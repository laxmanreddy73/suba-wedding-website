import Hero from "../components/Hero"
import { Helmet } from "react-helmet-async"

const Home = () => {
  const domain = "https://subadesignsanddecoration.com"

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Suba Designs & Decorations",
    url: domain,
    logo: "https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/logo.png",
    image: "https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/hero.jpg",
    description:
      "Luxury wedding planning and decor specialists creating magical wedding experiences in Kerala, Karnataka, and across India",
    sameAs: [
      "https://www.linkedin.com/company/suba-designs",
      "https://www.instagram.com/subadesigns",
      "https://www.facebook.com/subadesigns",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Suba Designs Studios",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    telephone: "+91-XXXXXXXXXX",
    priceRange: "$$$$",
    ratingValue: "4.9",
    reviewCount: "150",
  }

  return (
    <>
      <Helmet>
        <title>Premium Wedding Planners & Luxury Decor Specialists | Suba Designs & Decorations</title>
        <meta
          name="description"
          content="Award-winning wedding planners and luxury decor specialists. Suba Designs creates breathtaking wedding experiences with bespoke mandap design, floral arrangements, and complete event coordination across Kerala, Karnataka, and India."
        />
        <meta
          name="keywords"
          content="wedding planner, luxury wedding decor, wedding designer, mandap design, wedding decoration, event planning, Kerala wedding, marriage events, suba designs, suba events, wedding services"
        />
        <link rel="canonical" href={domain} />

        {/* Open Graph Tags */}
        <meta property="og:title" content="Premium Wedding Planners & Luxury Decor | Suba Designs" />
        <meta
          property="og:description"
          content="Luxury wedding planning and bespoke decor specialists creating magical moments since 2010"
        />
        <meta property="og:url" content={domain} />
        <meta property="og:image" content="https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/hero.jpg" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Suba Designs & Decorations" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Premium Wedding Planners & Luxury Decor | Suba Designs" />
        <meta name="twitter:description" content="Luxury wedding planning with bespoke decor and flawless execution" />
        <meta name="twitter:image" content="https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/hero.jpg" />

        {/* JSON-LD Organization Schema */}
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>

      <div className="min-h-screen bg-white">
        <Hero />
      </div>
    </>
  )
}

export default Home
