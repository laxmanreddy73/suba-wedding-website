import PortfolioComponent from "../components/Portfolio"
import { Helmet } from "react-helmet-async"
import { JSONLDSchema } from "../components/JSONLDSchema"

const Portfolio = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/portfolio`
  const imageUrl = `${domain}/images/portfolio-preview.jpg`

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Wedding Portfolio - Suba Designs",
    description: "Gallery of luxury wedding designs, mandap decorations, and event transformations",
    url: currentUrl,
    image: imageUrl,
  }

  return (
    <>
      <Helmet>
        <title>Wedding Portfolio | Luxury Decor & Design Gallery | Suba Designs</title>
        <meta
          name="description"
          content="Explore our stunning wedding portfolio featuring luxury mandap designs, floral arrangements, intimate wedding setups, and breathtaking transformations. See our best work in wedding decoration and event design."
        />
        <meta
          name="keywords"
          content="wedding portfolio, wedding design gallery, mandap designs, wedding decor ideas, luxury wedding ideas, wedding inspiration, event design, Kerala weddings, marriage decoration, suba designs portfolio"
        />
        <link rel="canonical" href={currentUrl} />

        {/* Open Graph Tags */}
        <meta property="og:title" content="Wedding Portfolio | Luxury Decor Gallery | Suba Designs" />
        <meta
          property="og:description"
          content="Stunning gallery of luxury wedding decor, mandap designs, and event transformations. Get inspiration for your dream wedding."
        />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Wedding Portfolio | Luxury Designs" />
        <meta name="twitter:description" content="View our stunning wedding decor and design gallery" />
        <meta name="twitter:image" content={imageUrl} />
      </Helmet>

      <JSONLDSchema schema={portfolioSchema} />

      <div className="min-h-screen bg-white pt-20">
        <PortfolioComponent />
      </div>
    </>
  )
}

export default Portfolio
