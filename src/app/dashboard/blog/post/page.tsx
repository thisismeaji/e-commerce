import { Suspense } from "react";

import { BlogPostForm } from "@/components/blog-post-form";

export default function BlogPostPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 lg:p-6">
      <Suspense fallback={null}>
        <BlogPostForm />
      </Suspense>
    </div>
  );
}
