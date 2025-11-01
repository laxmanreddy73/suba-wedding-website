import type React from "react"
import { Helmet } from "react-helmet-async"

interface BlogPostHelmetProps {
  title: string
  description: string
  slug: string
  image: string
  keywords: string[]
  author: string
  date: string
}

export const BlogPostHelmet: React.FC<BlogPostHelmetProps> = ({
  title,
  description,
  slug,
  image,
  keywords,
  author,
  date,
}) => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/blog/${slug}`

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image,
    datePublished: date,
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "Suba Designs & Decorations",
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/logo.png",
        width: 250,
        height: 60,
      },
    },
  }

  return (
    <Helmet>
      <title>{`${title} | Suba Designs Blog`}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta name="author" content={author} />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="article" />
      <meta property="article:published_time" content={date} />
      <meta property="article:author" content={author} />
      <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
    </Helmet>
  )
}
