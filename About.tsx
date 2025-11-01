import AboutComponent from "../components/About"
import { SEOHelmet } from "../components/SEOHelmet"
import { JSONLDSchema } from "../components/JSONLDSchema"
import { organizationSchema, breadcrumbSchema } from "../utils/schemas"

const About = () => {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Suba Designs & Decorations",
    url: "https://subadesignsanddecoration.com/about",
    description:
      "Award-winning wedding planning and luxury decor specialists since 2010. Meet our team of expert designers and event coordinators.",
    foundingDate: "2010",
    foundingLocation: "Kerala, India",
    numberOfEmployees: "15+",
    areaServed: ["Kerala", "Karnataka", "Tamil Nadu", "Telangana"],
  }

  return (
    <>
      <SEOHelmet
        title="About Suba Designs - Award Winning Wedding Planners Since 2010"
        description="Learn about Suba Designs & Decorations, our journey creating luxury wedding experiences, our team of award-winning designers, and our commitment to perfection in every celebration."
        url="/about"
        keywords="about suba designs, wedding planners story, luxury event designers, wedding design experience, award winning planners, wedding experts, professional event coordination, marriage event specialists"
      />
      <JSONLDSchema schema={organizationSchema} />
      <JSONLDSchema schema={breadcrumbSchema("/about")} />
      <JSONLDSchema schema={aboutSchema} />

      <div className="min-h-screen bg-white pt-20">
        <AboutComponent />
      </div>
    </>
  )
}

export default About
