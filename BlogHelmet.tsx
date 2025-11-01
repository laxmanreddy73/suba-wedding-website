import { Helmet } from "react-helmet-async"

export const BlogHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/blog`

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: domain },
      { "@type": "ListItem", position: 2, name: "Blog", item: currentUrl },
    ],
  }

  return (
    <Helmet>
      <title>Wedding Blog - Tips, Trends & Inspiration | Suba Designs</title>
      <meta
        name="description"
        content="Discover wedding trends, design tips, event planning guides, and inspiration from Suba Designs. Read expert advice on marriage events, mehendi, and celebration planning."
      />
      <meta
        name="keywords"
        content="wedding blog, wedding trends, event planning, wedding design, mehendi, marriage events, wedding tips, suba events, suba designs, wedding advice, event ideas"
      />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content="Wedding Blog - Tips, Trends & Inspiration | Suba Designs" />
      <meta
        property="og:description"
        content="Expert tips, trends, and inspiration for planning your perfect celebration from Suba Designs."
      />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
    </Helmet>
  )
}
