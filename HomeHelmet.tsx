import { Helmet } from "react-helmet-async"

export const HomeHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Suba Designs & Decorations",
    url: domain,
    logo: "https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/logo.png",
    sameAs: [
      "https://www.instagram.com/subadesigns",
      "https://www.facebook.com/subadesigns",
      "https://twitter.com/subadesigns",
    ],
    description:
      "Luxury wedding planning and decor specialists creating magical wedding experiences in Kerala and Karnataka",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
  }

  return (
    <Helmet>
      <title>Premium Wedding Planners & Luxury Decor Specialists | Suba Designs</title>
      <meta
        name="description"
        content="Suba Designs creates breathtaking wedding experiences with bespoke decor, flawless planning, and magical moments. Expert wedding planners in Kerala & Karnataka."
      />
      <meta
        name="keywords"
        content="wedding planner, wedding decorator, suba designs, wedding events, luxury wedding planning, wedding decor, marriage events, mehendi decoration, wedding coordinator"
      />
      <link rel="canonical" href={domain} />
      <meta property="og:title" content="Premium Wedding Planners & Luxury Decor Specialists | Suba Designs" />
      <meta
        property="og:description"
        content="Suba Designs creates breathtaking wedding experiences with bespoke decor, flawless planning, and magical moments."
      />
      <meta property="og:url" content={domain} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
    </Helmet>
  )
}
