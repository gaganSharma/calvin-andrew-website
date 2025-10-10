import React from 'react';
import BlogPostContent from './BlogPostContent';

export function generateStaticParams() {
  return [
    { slug: 'why-mes-matters' },
    { slug: 'digital-twin-monitoring' },
    { slug: 'process-optimization-guide' },
    { slug: 'roi-mes-investment' },
    { slug: 'bim-mes-integration' },
    { slug: 'change-management-mes' },
  ];
}

const BlogPostPage = () => {
  return <BlogPostContent />;
};

export default BlogPostPage;
