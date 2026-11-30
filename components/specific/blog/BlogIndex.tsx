import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import styles from "@/components/specific/solutions/Solution.module.css";
import { BLOG_PAGE_SIZE, blogPageCount, blogPagePath, readingMinutes, sortedBlogPosts } from "@/lib/blog";
import { SITE_NAME, SITE_URL, buildBreadcrumbJsonLd } from "@/lib/seo";

import blog from "./Blog.module.css";

/** One page of the blog index: page 1 is /blog, the rest are /blog/page/2 and so on. */
export default function BlogIndex({ page }: { page: number }) {
  const posts = sortedBlogPosts.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, ...(page > 1 ? [{ name: `Page ${page}`, path: blogPagePath(page) }] : [])];

  return (
    <main className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(crumbs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: `${SITE_NAME} Blog`,
        url: `${SITE_URL}${blogPagePath(page)}`,
        inLanguage: "en-US",
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
        blogPost: posts.map((post) => ({ "@type": "BlogPosting", headline: post.title, url: `${SITE_URL}/blog/${post.slug}`, datePublished: post.datePublished, image: `${SITE_URL}${post.cover.src}` })),
      }} />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.wrap}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          {page > 1 ? (
            <>
              <Link href="/blog">Blog</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">Page {page}</span>
            </>
          ) : (
            <span aria-current="page">Blog</span>
          )}
        </nav>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>The NeuVault blog{page > 1 ? ` · Page ${page} of ${blogPageCount}` : ""}</p>
          <h1>Plain answers about dates, renewals and paperwork.</h1>
          <p className={styles.lede}>One question per post, answered in the first two lines.</p>
        </header>
        <section className={styles.section} aria-label="Posts">
          <ul className={blog.posts}>
            {posts.map((post, index) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className={blog.post}>
                  <Image src={post.cover.src} alt="" width={post.cover.width} height={post.cover.height} sizes="(max-width: 700px) 100vw, 540px" priority={index < 2} />
                  <span className={blog.postText}>
                    <span className={blog.topic}>{post.topic}</span>
                    <h2>{post.title}</h2>
                    <p>{post.metaDescription}</p>
                    <span className={blog.postMeta}>{readingMinutes(post)} min read</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {blogPageCount > 1 ? (
            <nav className={blog.pager} aria-label="Blog pages">
              {page > 1 ? <Link href={blogPagePath(page - 1)} rel="prev" className={blog.pagerStep}><ArrowLeft size={15} aria-hidden="true" /> Newer</Link> : <span className={blog.pagerStep} aria-disabled="true"><ArrowLeft size={15} aria-hidden="true" /> Newer</span>}
              <ol>
                {Array.from({ length: blogPageCount }, (_, index) => index + 1).map((number) => (
                  <li key={number}>
                    {number === page ? <span aria-current="page">{number}</span> : <Link href={blogPagePath(number)} aria-label={`Page ${number}`}>{number}</Link>}
                  </li>
                ))}
              </ol>
              {page < blogPageCount ? <Link href={blogPagePath(page + 1)} rel="next" className={blog.pagerStep}>Older <ArrowRight size={15} aria-hidden="true" /></Link> : <span className={blog.pagerStep} aria-disabled="true">Older <ArrowRight size={15} aria-hidden="true" /></span>}
            </nav>
          ) : null}
        </section>
      </div>
    </main>
  );
}
