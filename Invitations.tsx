import InvitationMaker from "../components/InvitationMaker"
import { SEOHelmet } from "../components/SEOHelmet"
import { Helmet } from "react-helmet-async"

const Invitations = () => {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Digital Wedding Invitation Maker",
    description: "Create beautiful digital wedding invitations and e-invites for your marriage events",
    url: "https://subadesignsanddecoration.com/invitations",
    applicationCategory: "ProductionApplication",
    offers: {
      "@type": "Offer",
      price: "Free",
      priceCurrency: "USD",
    },
  }

  return (
    <>
      <SEOHelmet
        title="Digital Wedding Invitations & E-Invites Maker | Suba Designs"
        description="Create stunning digital wedding invitations and e-invites instantly. Customize beautiful invitation designs for your marriage events, mehendi, and celebrations."
        url="/invitations"
        keywords="digital invitations, e-invites, wedding invitations, invitation maker, online invitations, customize invites, marriage event invitations, mehendi invites, wedding cards, digital cards"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(toolSchema)}</script>
      </Helmet>

      <div className="min-h-screen bg-white pt-20">
        <InvitationMaker />
      </div>
    </>
  )
}

export default Invitations
