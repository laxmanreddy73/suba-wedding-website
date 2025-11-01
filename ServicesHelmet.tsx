import { Helmet } from "react-helmet-async"

export const ServicesHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/services`

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Suba Designs & Decorations",
    url: domain,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Wedding Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Wedding Planning & Coordination" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Mandap & Decor Design" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Floral Arrangements" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Lighting & Stage Design" },
        },
      ],
    },
  }

  return (
    <Helmet>
      <title>Wedding Planning & Decor Services | Suba Designs</title>
      <meta
        name="description"
        content="Explore our comprehensive wedding planning and decor services including mandap design, floral arrangements, lighting design, and complete event coordination for your dream wedding."
      />
      <meta
        name="keywords"
        content="wedding services, wedding planning, decor services, mandap design, floral design, event coordination, wedding lighting, venue decoration, suba events, wedding coordinator"
      />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content="Wedding Planning & Decor Services | Suba Designs" />
      <meta
        property="og:description"
        content="Discover our full range of wedding planning and decoration services tailored to make your special day unforgettable."
      />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(servicesSchema)}</script>
    </Helmet>
  )
}
