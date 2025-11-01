"use client"

import { useParams, Link } from "react-router-dom"
import { SEOHelmet } from "../components/SEOHelmet"
import { JSONLDSchema } from "../components/JSONLDSchema"
import { getPostBySlug, blogPosts } from "../data/blogPosts"
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react"

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : null

  if (!post) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Blog Post Not Found</h1>
          <Link to="/blog" className="text-champagne-600 hover:text-champagne-700">
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Suba Designs & Decoration",
      url: "https://subadesignsanddecoration.com",
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/djex6hliw/image/upload/v1751038841/logo.png",
        width: 250,
        height: 60,
      },
    },
    keywords: post.keywords.join(", "),
    articleSection: post.category,
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://subadesignsanddecoration.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://subadesignsanddecoration.com/blog" },
      {
        "@type": "ListItem",
        position: 3,
        name: post.category,
        item: `https://subadesignsanddecoration.com/blog?category=${post.category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: post.title,
        item: `https://subadesignsanddecoration.com/blog/${post.slug}`,
      },
    ],
  }

  const relatedPosts = blogPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3)

  return (
    <>
      <SEOHelmet
        title={post.title}
        description={post.description}
        url={`/blog/${post.slug}`}
        type="article"
        keywords={post.keywords.join(", ")}
        image={post.image}
      />
      <JSONLDSchema schema={articleSchema} />
      <JSONLDSchema schema={breadcrumbSchema} />

      <article className="min-h-screen bg-white pt-20">
        {/* Hero Image */}
        <div className="w-full h-96 md:h-[500px] overflow-hidden">
          <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Back Button */}
          <Link
            to="/blog"
            className="inline-flex items-center text-champagne-600 hover:text-champagne-700 mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>

          {/* Meta Information */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-4 text-gray-600 mb-6">
              <span className="inline-block bg-champagne-100 text-champagne-700 px-4 py-2 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif text-gray-800 mb-6 leading-tight">{post.title}</h1>

            <div className="flex flex-wrap gap-6 text-gray-600 text-sm md:text-base border-b border-gray-200 pb-6">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime} min read</span>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none mb-12">
            {post.content.split("\n\n").map((paragraph, index) => {
              if (paragraph.startsWith("##")) {
                return (
                  <h2 key={index} className="text-3xl font-serif text-gray-800 mt-8 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                )
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={index} className="text-2xl font-serif text-gray-700 mt-6 mb-3">
                    {paragraph.replace("### ", "")}
                  </h3>
                )
              }
              if (paragraph.startsWith("- ")) {
                return (
                  <ul key={index} className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
                    {paragraph.split("\n").map((item, i) => (
                      <li key={i} className="ml-4">
                        {item.replace("- ", "")}
                      </li>
                    ))}
                  </ul>
                )
              }
              if (paragraph.match(/^\d+\. /)) {
                return (
                  <ol key={index} className="list-decimal list-inside space-y-2 text-gray-700 leading-relaxed">
                    {paragraph.split("\n").map((item, i) => (
                      <li key={i} className="ml-4">
                        {item.replace(/^\d+\. /, "")}
                      </li>
                    ))}
                  </ol>
                )
              }
              return (
                <p key={index} className="text-gray-700 leading-relaxed mb-4">
                  {paragraph}
                </p>
              )
            })}
          </div>

          {/* Tags */}
          <div className="mb-12 pb-12 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Share Section */}
          <div className="mb-12 bg-champagne-50 p-6 rounded-lg">
            <div className="flex items-center gap-4 mb-4">
              <Share2 className="h-5 w-5 text-champagne-600" />
              <h3 className="font-semibold text-gray-800">Share This Article</h3>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-sm">
                Facebook
              </button>
              <button className="px-6 py-2 bg-sky-400 text-white rounded-full hover:bg-sky-500 transition-colors text-sm">
                Twitter
              </button>
              <button className="px-6 py-2 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition-colors text-sm">
                Pinterest
              </button>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div>
              <h2 className="text-3xl font-serif text-gray-800 mb-8">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`} className="group cursor-pointer">
                    <div className="overflow-hidden rounded-lg mb-4 h-48">
                      <img
                        src={relatedPost.image || "/placeholder.svg"}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-sm text-champagne-600 font-medium mb-2">{relatedPost.category}</p>
                    <h3 className="text-lg font-serif text-gray-800 group-hover:text-champagne-600 transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">{relatedPost.readTime} min read</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  )
}

export default BlogPost
