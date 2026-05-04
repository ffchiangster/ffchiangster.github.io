import { MDXRemote } from 'next-mdx-remote/rsc'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  let post
  try {
    post = getPostBySlug(params.slug)
  } catch {
    notFound()
  }

  return (
    <article className="flex flex-col gap-8">
      <div>
        <Link href="/blog" className="text-sm text-gray-500 hover:text-gray-300 transition-colors mb-6 inline-block">
          ← Back to blog
        </Link>
        <p className="text-sm text-gray-500 mb-1">{post.date}</p>
        <h1 className="text-4xl font-bold tracking-tight">{post.title}</h1>
        {post.description && (
          <p className="text-gray-400 mt-2">{post.description}</p>
        )}
      </div>

      <div className="prose prose-invert prose-gray max-w-none">
        <MDXRemote source={post.content} />
      </div>
    </article>
  )
}
