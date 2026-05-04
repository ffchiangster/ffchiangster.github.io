import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Blog</h1>
        <p className="text-gray-400">Thoughts and write-ups</p>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-500">No posts yet — check back soon.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition-colors"
            >
              <p className="text-xs text-gray-500 mb-1">{post.date}</p>
              <h2 className="text-lg font-semibold group-hover:text-gray-200 transition-colors">
                {post.title}
              </h2>
              {post.description && (
                <p className="text-gray-400 text-sm mt-1">{post.description}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
