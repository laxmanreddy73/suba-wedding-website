import ContactComponent from "../components/Contact"
import { SEOHelmet } from "../components/SEOHelmet"
import { JSONLDSchema } from "../components/JSONLDSchema"
import { faqSchema, breadcrumbSchema } from "../utils/schemas"

const Contact = () => {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Suba Designs & Decorations",
    url: "https://subadesignsanddecoration.com/contact",
    description: "Get in touch with Suba Designs for your wedding planning and event decoration needs",
    contactType: "Customer Service",
    telephone: "+91-XXXXXXXXXX",
    email: "info@subadesignsanddecoration.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Suba Designs Studios",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
  }

  return (
    <>
      <SEOHelmet
        title="Contact Us - Wedding Planner Consultation | Suba Designs"
        description="Contact Suba Designs & Decorations to discuss your wedding plans and get personalized consultation. Reach our award-winning wedding planners for quotes and event coordination."
        url="/contact"
        keywords="contact wedding planner, get in touch, wedding consultation, free quote, wedding inquiry, event planning contact, marriage event planning"
      />
      <JSONLDSchema schema={faqSchema} />
      <JSONLDSchema schema={breadcrumbSchema("/contact")} />
      <JSONLDSchema schema={contactSchema} />

      <div className="min-h-screen bg-white pt-20">
        <ContactComponent />
      </div>
    </>
  )
}

export default Contact
