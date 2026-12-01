export const SITE = {
  title: 'Hugo FS',
  description: "Hugo Ferrando Seage's personal website: projects, blog and photos.",
  url: 'https://hugofs.com',
} as const

// Public custom domain of the R2 bucket (hugofs-photos). Photos are always served
// through Cloudflare Image Transformations, which resize them, pick AVIF/WebP per
// browser and drop EXIF metadata (GPS etc.). Originals are never linked.
export const PHOTOS_URL = import.meta.env.PUBLIC_PHOTOS_URL ?? 'https://photos.hugofs.com'

const SIZES = {
  thumb: 'width=500,quality=75',
  large: 'width=2560,quality=85',
} as const

export const photoUrl = (key: string, size: keyof typeof SIZES) =>
  `${PHOTOS_URL}/cdn-cgi/image/${SIZES[size]},fit=scale-down,format=auto,metadata=none/${key
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`

// giscus: fill these in from https://giscus.app once Discussions are enabled
// on the repo and the giscus app is installed. Comments are hidden while empty.
export const GISCUS = {
  repo: 'hugo19941994/hugofs',
  repoId: 'MDEwOlJlcG9zaXRvcnk2NDYxMDU4MA==',
  category: 'Comments',
  categoryId: 'DIC_kwDOA9nhFM4DMbet',
} as const
