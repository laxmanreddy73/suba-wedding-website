import { Helmet } from "react-helmet-async"

export const DeveloperHelmet = () => {
  const domain = "https://subadesignsanddecoration.com"
  const currentUrl = `${domain}/developer`
  const developerImage = "https://i.ibb.co/cRqjT7C/Whats-App-Image-2025-03-10-at-11-46-13-AM.jpg"

  return (
    <Helmet>
      <title>Laxman Reddy Kotta - Full Stack Developer | Suba Designs</title>
      <meta
        name="description"
        content="Meet Laxman Reddy Kotta, a passionate full-stack developer with 3+ years of experience in React, Node.js, and modern web technologies. View portfolio and projects."
      />
      <meta
        name="keywords"
        content="full stack developer, react developer, node.js developer, web developer portfolio, Hyderabad developer, web development, software engineer"
      />
      <link rel="canonical" href={currentUrl} />
      <meta property="og:title" content="Laxman Reddy Kotta - Full Stack Developer" />
      <meta
        property="og:description"
        content="Full Stack Developer with expertise in React, Node.js, TypeScript, and modern web technologies."
      />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={developerImage} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}
