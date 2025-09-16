import React from "react";
import { Calendar, User, Tag } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Building Responsive Web Applications with React",
      excerpt:
        "Learn how to create responsive web applications using React and modern CSS techniques. This comprehensive guide covers everything from mobile-first design to advanced responsive patterns.",
      date: "2024-01-15",
      author: "John Adepelumi",
      tags: ["React", "CSS", "Responsive Design"],
      readTime: "8 min read",
    },
    {
      id: 2,
      title: "The Future of Frontend Development",
      excerpt:
        "Exploring upcoming trends and technologies that will shape the future of frontend development. From WebAssembly to AI-powered development tools.",
      date: "2024-01-08",
      author: "John Adepelumi",
      tags: ["Frontend", "Technology", "Future"],
      readTime: "6 min read",
    },
    {
      id: 3,
      title: "Optimizing Performance in React Applications",
      excerpt:
        "Best practices for optimizing React application performance, including code splitting, lazy loading, and efficient state management strategies.",
      date: "2024-01-01",
      author: "John Adepelumi",
      tags: ["React", "Performance", "Optimization"],
      readTime: "10 min read",
    },
    {
      id: 4,
      title: "CSS Grid vs Flexbox: When to Use What",
      excerpt:
        "A comprehensive comparison of CSS Grid and Flexbox, with practical examples and use cases to help you choose the right layout method.",
      date: "2023-12-25",
      author: "John Adepelumi",
      tags: ["CSS", "Layout", "Grid", "Flexbox"],
      readTime: "7 min read",
    },
  ];

  return (
    <div className="h-full overflow-auto">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-window-chrome-foreground">
          Developer Blog
        </h1>

        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-card p-4 border border-border hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="mb-3">
                <h2 className="text-lg font-bold text-card-foreground mb-2 hover:text-primary transition-colors">
                  {post.title}
                </h2>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>
              </div>

              <p className="text-card-foreground/80 mb-4 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 text-xs bg-accent text-accent-foreground px-2 py-1 border border-border"
                  >
                    <Tag size={10} />
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="inline-block bg-muted p-4 border border-border">
            <p className="text-muted-foreground text-sm">
              📝 More blog posts coming soon! Follow me on social media for
              updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
