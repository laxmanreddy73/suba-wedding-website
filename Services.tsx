import ServicesComponent from "../components/Services"
import Process from "../components/Process"
import { SEOHelmet } from "../components/SEOHelmet"
import { JSONLDSchema } from "../components/JSONLDSchema"
import { servicesSchema, breadcrumbSchema } from "../utils/schemas"

const Services = () => {
  return (
    <>
      <SEOHelmet
        title="Wedding Planning & Decor Services | Professional Event Coordination | Suba Designs"
        description="Comprehensive wedding planning and decor services including mandap design, floral arrangements, lighting design, and complete event coordination. Expert wedding event planning for all marriage celebrations."
        url="/services"
        keywords="wedding services, wedding planning, decor services, mandap design, floral design, event coordination, wedding lighting, venue decoration, marriage events, wedding decorators, event planners, wedding consultants, suba events, suba designs"
      />
      <JSONLDSchema schema={servicesSchema} />
      <JSONLDSchema schema={breadcrumbSchema("/services")} />

      <div className="min-h-screen bg-white pt-20">
        <ServicesComponent />
        <Process />
      </div>
    </>
  )
}

export default Services
