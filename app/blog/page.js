import React from "react";
import Link from "next/link";

export default function Blog() {
  const blogs = [
    {
      id: 1,
      title: "First Blog",
      description: "First Blog description",
    },
    {
       id: 2,
      title: "2nd Blog",
      description: "2nd Blog description",
    },
  ];

  return (
    <main className="mt-15">
      <div>Blog Pages</div>
      <ul>
        {blogs.map((blog) => (

          <li className="mb-5" key={blog.id}>
            
            <Link href={`/blog/${blog.id}`}>{blog.title}</Link>

          </li>

        ))}
      </ul>
    </main>
  );
}
