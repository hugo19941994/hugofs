import type { Loader } from 'astro/loaders'
import { GetObjectCommand, ListObjectsV2Command, S3Client, type _Object } from '@aws-sdk/client-s3'
import exifr from 'exifr'
import { loadEnv } from 'vite'

/**
 * Build-time loader for photo albums stored in R2.
 *
 * Every top-level "folder" in the bucket is an album. For each photo only the
 * first 128 KB are downloaded (EXIF lives at the start of the file) to read the
 * GPS position, which is rounded to ~1 km before it ends up in the public site.
 *
 * Needs R2_ACCOUNT_ID, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY (read-only token
 * scoped to the bucket), from the environment or a local .env file. Without them
 * the photos page simply renders empty.
 */
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|heic|tiff?)$/i
const EXIF_BYTES = 128 * 1024
const round = (n: number) => Math.round(n * 100) / 100

type Point = { lat: number; lon: number }

export function r2AlbumsLoader(): Loader {
  return {
    name: 'r2-albums',
    async load({ store, logger, parseData }) {
      // Real environment variables (CI) win over .env files (local development)
      const env = { ...loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), 'R2_'), ...process.env }
      const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = env
      const bucket = env.R2_BUCKET ?? 'hugofs-photos'

      if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
        logger.warn('R2 credentials not set (environment or .env), skipping photo albums')
        return
      }

      const s3 = new S3Client({
        region: 'auto',
        endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
        credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
      })

      const objects: _Object[] = []
      let token: string | undefined
      do {
        const page = await s3.send(new ListObjectsV2Command({ Bucket: bucket, ContinuationToken: token }))
        objects.push(...(page.Contents ?? []))
        token = page.NextContinuationToken
      } while (token)

      logger.info(`Found ${objects.length} objects in bucket "${bucket}"`)

      const albums = new Map<string, string[]>()
      const skipped: string[] = []
      for (const { Key } of objects) {
        if (!Key || Key.endsWith('/')) continue // folder placeholder objects
        if (!Key.includes('/') || !IMAGE_EXT.test(Key)) {
          skipped.push(Key)
          continue
        }
        const album = Key.split('/')[0]
        albums.set(album, [...(albums.get(album) ?? []), Key])
      }
      if (skipped.length) {
        logger.warn(
          `Skipped ${skipped.length} objects that are not images inside an album folder, e.g. ${skipped
            .slice(0, 5)
            .map(k => `"${k}"`)
            .join(', ')}`,
        )
      }

      const readGps = async (key: string): Promise<Point | null> => {
        try {
          const res = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key, Range: `bytes=0-${EXIF_BYTES - 1}` }))
          const bytes = await res.Body!.transformToByteArray()
          const gps = await exifr.gps(bytes)
          if (!gps || !Number.isFinite(gps.latitude) || !Number.isFinite(gps.longitude)) return null
          return { lat: round(gps.latitude), lon: round(gps.longitude) }
        } catch (err) {
          logger.warn(`Could not read EXIF of ${key}: ${err}`)
          return null
        }
      }

      store.clear()
      for (const [id, keys] of [...albums].sort(([a], [b]) => a.localeCompare(b))) {
        keys.sort()
        const heat = (await Promise.all(keys.map(readGps))).filter((p): p is Point => p !== null)
        const center = heat.length
          ? {
              lat: round(heat.reduce((s, p) => s + p.lat, 0) / heat.length),
              lon: round(heat.reduce((s, p) => s + p.lon, 0) / heat.length),
            }
          : null

        const data = await parseData({ id, data: { title: id, photos: keys, heat, center } })
        store.set({ id, data })
        logger.info(`Album "${id}": ${keys.length} photos, ${heat.length} with GPS`)
      }
    },
  }
}
