import { useEffect } from 'react'
import { blogHubDescription, blogKeyOf, blogTitle, langOfPath, notFoundTitle } from '@/config/routes'
import { blogApi } from '@/lib/blog'
import { BlogArticle, BlogCategory, BlogHub } from '@/pages/Blog'
import NotFound from '@/pages/NotFound'

// Todo lo que está bajo /en/blog y /es/blog, en un archivo aparte del resto del sitio (los textos del blog son los datos más pesados).
export default function BlogRoute({ path }: { path: string }) {
  const lang = langOfPath(path)
  const slug = path.split('/')[3] ?? '' // /<lang>/blog/<slug>
  const key = slug ? blogKeyOf(lang, slug) : undefined
  const { categoryOf, articleOf } = blogApi(lang)
  const category = key ? categoryOf(key) : undefined
  const article = key ? articleOf(key) : undefined
  const found = !slug || !!category || !!article
  const title = category ? blogTitle(lang, 'category', category.name) : article ? blogTitle(lang, 'article', article.title) : found ? blogTitle(lang, 'hub') : notFoundTitle[lang]
  const description = category ? category.description : article ? article.excerpt : blogHubDescription(lang)
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description ?? '')
  }, [title, description])
  if (category) return <BlogCategory category={category} />
  if (article) return <BlogArticle article={article} />
  return found ? <BlogHub /> : <NotFound />
}
