import { Helmet } from "react-helmet-async"

export const InvitationsHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/invitations`

  return (
    <Helmet>
      <title>Digital Wedding Invitations & E-Invites | Suba Designs</title>
      <meta
        name="description"
        content="Create beautiful digital wedding invitations with our invitation maker. Customize and send stunning e-invites to your guests instantly."
      />
      <meta
        name="keywords"
        content="digital invitations, e-invites, wedding invitations, invitation maker, online invitations, customize invites, digital wedding cards"
      />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content="Digital Wedding Invitations & E-Invites | Suba Designs" />
      <meta
        property="og:description"
        content="Create and send beautiful digital wedding invitations with ease using our customizable invitation maker."
      />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}
