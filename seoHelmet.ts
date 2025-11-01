export interface SEOConfig {
  title: string
  description: string
  url: string
  image?: string
  type?: "website" | "article" | "business.business"
  author?: string
  keywords?: string
  canonicalUrl?: string
}

export const siteConfig = {
  name: "Suba Designs & Decorations",
  domain: "https://subadesigns.com",
  description: "Luxury wedding planning and decor specialists creating magical wedding experiences",
  defaultImage: "https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/flv16ko3frkbck7e7fdl.jpg",
  social: {
    instagram: "https://www.instagram.com/subadesigns",
    facebook: "https://www.facebook.com/subadesigns",
    twitter: "https://twitter.com/subadesigns",
  },
}

export const generateSEOConfig = (config: SEOConfig): SEOConfig => {
  return {
    ...config,
    url: config.url.startsWith("http") ? config.url : `${siteConfig.domain}${config.url}`,
    image: config.image || siteConfig.defaultImage,
    type: config.type || "website",
    canonicalUrl: config.canonicalUrl || config.url,
  }
}
