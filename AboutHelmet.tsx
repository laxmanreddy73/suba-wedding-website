import { Helmet } from "react-helmet-async"

export const AboutHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/about`

  return (
    <Helmet>
      <title>About Suba Designs - Award Winning Wedding Planners</title>
      <meta
        name="description"
        content="Learn about Suba Designs & Decorations, our journey since 2010 creating luxury wedding experiences, our team of award-winning designers, and our commitment to perfection."
      />
      <meta
        name="keywords"
        content="about suba designs, wedding planners story, luxury event designers, wedding design experience, award winning planners, wedding planning expertise, event coordination"
      />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content="About Suba Designs - Award Winning Wedding Planners" />
      <meta
        property="og:description"
        content="Discover our journey, team, and passion for creating unforgettable wedding experiences since 2010."
      />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}
