import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { r2AlbumsLoader } from './lib/r2-albums'

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
  }),
})

const point = z.object({ lat: z.number(), lon: z.number() })

const albums = defineCollection({
  loader: r2AlbumsLoader(),
  schema: z.object({
    title: z.string(),
    photos: z.array(z.string()),
    heat: z.array(point),
    center: point.nullable(),
  }),
})

export const collections = { posts, albums }
