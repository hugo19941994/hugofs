import { getCollection } from 'astro:content'

export async function getPosts() {
  const posts = await getCollection('posts')
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}

/** YYYY-MM-DD, as the original site showed dates */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10)
