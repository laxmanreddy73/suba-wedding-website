import type React from "react"
import { Helmet } from "react-helmet-async"

interface Schema {
  "@context": string
  "@type": string | string[]
  [key: string]: any
}

interface Props {
  schema: Schema
}

export const JSONLDSchema: React.FC<Props> = ({ schema }) => {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}
