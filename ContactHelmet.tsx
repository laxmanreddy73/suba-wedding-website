import { Helmet } from "react-helmet-async"

export const ContactHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/contact`

  return (
    <Helmet>
      <title>Contact Suba Designs - Wedding Planning Consultation</title>
      <meta
        name="description"
        content="Contact Suba Designs & Decorations to discuss your wedding plans. Reach out to our team for personalized consultation and quotes."
      />
      <meta
        name="keywords"
        content="contact wedding planner, get in touch, wedding consultation, free quote, wedding inquiry, suba designs contact"
      />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content="Contact Suba Designs - Wedding Planning Consultation" />
      <meta
        property="og:description"
        content="Get in touch with our team at Suba Designs for your wedding planning needs. We're here to make your dream wedding a reality."
      />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}
