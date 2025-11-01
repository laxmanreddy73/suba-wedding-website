import { Helmet } from "react-helmet-async"

export const PortfolioHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/portfolio`
  const imageUrl = `${domain}/images/portfolio-preview.jpg`

  return (
    <Helmet>
      <title>Wedding Portfolio | Suba Designs - Our Best Creations</title>
      <meta
        name="description"
        content="Explore the portfolio of Suba Designs, specializing in luxury wedding decor and bespoke event design. See our stunning transformations and creative concepts."
      />
      <meta
        name="keywords"
        content="wedding portfolio, wedding designs, event decoration portfolio, luxury wedding decor, wedding planning examples, mandap designs, wedding transformation, suba designs gallery"
      />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content="Wedding Portfolio | Suba Designs - Our Best Creations" />
      <meta
        property="og:description"
        content="View our stunning wedding portfolio showcasing luxury decor, intricate designs, and breathtaking transformations."
      />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}
