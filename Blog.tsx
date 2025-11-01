"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { SEOHelmet } from "../components/SEOHelmet"
import { JSONLDSchema } from "../components/JSONLDSchema"
import { blogPosts, categories } from "../data/blogPosts"
import { Search, Calendar, Clock } from "lucide-react"

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    const matchesSearch =
      !searchTerm ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://subadesignsanddecoration.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://subadesignsanddecoration.com/blog" },
    ],
  }

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Wedding Blog - Tips, Trends & Inspiration",
    description:
      "Comprehensive wedding blog covering suba events, suba designs, marriage events, mehendi, and all celebration categories",
    url: "https://subadesignsanddecoration.com/blog",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: filteredPosts.slice(0, 12).map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://subadesignsanddecoration.com/blog/${post.slug}`,
        name: post.title,
      })),
    },
  }

  return (
    <>
      <SEOHelmet
        title="Wedding Blog - Expert Tips on Suba Events, Designs & Marriage Celebrations"
        description="Discover comprehensive wedding planning guides, suba events, suba designs, marriage event planning, mehendi celebrations, and all marriage event categories. Expert tips from Suba Designs."
        url="/blog"
        type="website"
        keywords="wedding blog, suba events, suba designs, marriage events, mehendi planning, wedding trends, event planning, wedding design, celebration ideas, marriage event planning, wedding tips, luxury weddings, Kerala weddings"
      />
      <JSONLDSchema schema={breadcrumbSchema} />
      <JSONLDSchema schema={collectionSchema} />

      <div className="min-h-screen bg-white pt-20">
        {/* Blog Hero */}
        <section className="bg-gradient-to-b from-champagne-50 to-white py-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">Wedding Blog & Inspiration</h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Expert tips, trends, and inspiration for planning your perfect celebration. Explore suba events, suba
              designs, and all marriage event categories.
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4">
            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles by title, keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-champagne-500"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase">Filter by Category</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-6 py-2 rounded-full transition-all ${
                    !selectedCategory ? "bg-champagne-600 text-white" : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  }`}
                >
                  All Articles
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2 rounded-full transition-all ${
                      selectedCategory === category
                        ? "bg-champagne-600 text-white"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">No articles found matching your search.</p>
              </div>
            ) : (
              <>
                <p className="text-gray-600 mb-8">
                  Showing {filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""}
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.slug}`}
                      className="group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                    >
                      {/* Image */}
                      <div className="relative overflow-hidden rounded-lg mb-4 h-48">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Category Badge */}
                      <div className="mb-3">
                        <span className="inline-block bg-champagne-100 text-champagne-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {post.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-xl font-serif text-gray-800 mb-2 group-hover:text-champagne-600 transition-colors">
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>

                      {/* Meta */}
                      <div className="flex gap-4 text-gray-500 text-xs">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime} min
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </>
  )
}

export default Blog
