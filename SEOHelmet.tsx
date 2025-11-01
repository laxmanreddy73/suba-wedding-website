import type React from "react"
import { Helmet } from "react-helmet-async"
import { type SEOConfig, siteConfig } from "../utils/seoHelmet"

interface Props extends SEOConfig {
  children?: React.ReactNode
}

export const SEOHelmet: React.FC<Props> = ({
  title,
  description,
  url,
  image,
  type = "website",
  author,
  keywords,
  canonicalUrl,
  children,
}) => {
  const fullTitle = `${title} | ${siteConfig.name}`
  const seoUrl = url.startsWith("http") ? url : `${siteConfig.domain}${url}`
  const canonical = canonicalUrl || seoUrl

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="title" content={fullTitle} />

      {keywords && <meta name="keywords" content={keywords} />}
      {author && <meta name="author" content={author} />}

      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || siteConfig.defaultImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={seoUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image || siteConfig.defaultImage} />

      {children}
    </Helmet>
  )
}
