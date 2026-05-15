import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: false,
  headerIds: false,
  mangle: false,
})

export function renderMarkdown(src) {
  if (!src) return ''
  return marked.parse(src)
}
