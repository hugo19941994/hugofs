import Giscus from '@giscus/react'
import { GISCUS } from '@/config'

export function Comments() {
  // Not configured yet (see GISCUS in src/config.ts)
  if (!GISCUS.repoId || !GISCUS.categoryId) return null

  return (
    <Giscus
      repo={GISCUS.repo}
      repoId={GISCUS.repoId}
      category={GISCUS.category}
      categoryId={GISCUS.categoryId}
      mapping="pathname"
      strict="1"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      // Rendered inside the white post card
      theme="light"
      lang="en"
      loading="lazy"
    />
  )
}
