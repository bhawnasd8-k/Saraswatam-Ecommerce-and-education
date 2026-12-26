import React from "react";
import BlogDetailClient from "./BlogDetailClient";
import { INITIAL_BLOG_POSTS } from "@/app/components/blog/blogData";

export function generateStaticParams() {
  return INITIAL_BLOG_POSTS.map((post) => ({
    id: post.id.toString(),
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const postId = parseInt(resolvedParams.id, 10);

  const post = INITIAL_BLOG_POSTS.find((p) => p.id === postId) || INITIAL_BLOG_POSTS[0];

  return <BlogDetailClient post={post} />;
}
