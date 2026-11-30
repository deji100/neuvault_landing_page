import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";
import blog from "@/components/specific/blog/Blog.module.css";
import DownloadLink from "@/components/specific/compare/DownloadLink";
import InlineLinks from "@/components/specific/compare/InlineLinks";
import styles from "@/components/specific/solutions/Solution.module.css";
import { blogPosts, getBlogPost, readingMinutes, wordCount, type BlogImage } from "@/lib/blog";
import { SITE_NAME, SITE_URL, buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  return buildMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.cover.src,
    imageAlt: post.cover.alt,
    article: { publishedTime: isoDay(post.datePublished), modifiedTime: isoDay(post.dateModified ?? post.datePublished), section: post.topic, tags: [post.keyword, post.topic] },
    feeds: { "application/rss+xml": "/blog/feed.xml" },
  });
}

const isoDay = (value: string) => `${value}T09:00:00.000Z`;
const longDate = (value: string) => new Date(`${value}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function Figure({ image }: { image: BlogImage }) {
  return (
    <figure className={blog.figure}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 800px) 100vw, 760px" />
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = post.related.map(getBlogPost).filter((item) => item !== undefined);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.metaDescription,
    image: { "@type": "ImageObject", url: `${SITE_URL}${post.cover.src}`, width: post.cover.width, height: post.cover.height, caption: post.cover.alt },
    datePublished: isoDay(post.datePublished),
    dateModified: isoDay(post.dateModified ?? post.datePublished),
    inLanguage: "en-US",
    keywords: [post.keyword, post.topic].join(", "),
    wordCount: wordCount(post),
    timeRequired: `PT${readingMinutes(post)}M`,
    isPartOf: { "@type": "Blog", "@id": `${SITE_URL}/blog#blog`, name: `${SITE_NAME} Blog`, url: `${SITE_URL}/blog` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    articleSection: post.topic,
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } },
  };

  return (
    <main className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])} />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={buildFaqJsonLd(post.faqs)} />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.wrap}>
        <article className={blog.column}>
          <nav className={`${styles.crumbs} ${blog.crumbsLeft}`} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/blog">Blog</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{post.topic}</span>
          </nav>

          <header className={blog.header}>
            <p className={blog.topic}>{post.topic}</p>
            <h1>{post.title}</h1>
            <p className={blog.meta}>
              <time dateTime={post.datePublished}>{longDate(post.datePublished)}</time>
              <span>{readingMinutes(post)} min read</span>
            </p>
          </header>

          <figure className={blog.cover}>
            <Image src={post.cover.src} alt={post.cover.alt} width={post.cover.width} height={post.cover.height} sizes="(max-width: 800px) 100vw, 760px" priority />
          </figure>

          <div className={blog.answer}>
            <strong>The short answer</strong>
            <p>{post.answer}</p>
          </div>

          <div className={blog.body}>
            <p>{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}><InlineLinks text={paragraph} /></p>)}
                {section.bullets ? <ul>{section.bullets.map((item) => <li key={item}><InlineLinks text={item} /></li>)}</ul> : null}
                {section.steps ? <ol>{section.steps.map((item) => <li key={item}><InlineLinks text={item} /></li>)}</ol> : null}
                {section.table ? (
                  <div className={blog.tableWrap}>
                    <table>
                      <thead><tr>{section.table.head.map((cell, index) => <th key={index} scope="col">{cell}</th>)}</tr></thead>
                      <tbody>{section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                ) : null}
                {section.image ? <Figure image={section.image} /> : null}
              </section>
            ))}

            <section className={blog.inApp} aria-labelledby="in-neuvault">
              <h2 id="in-neuvault">How NeuVault does it</h2>
              {post.inNeuVault.paragraphs.map((paragraph) => <p key={paragraph}><InlineLinks text={paragraph} /></p>)}
              <Link href={post.inNeuVault.link.href} className={blog.inAppLink}>
                {post.inNeuVault.link.label} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </section>

            <section aria-labelledby="questions">
              <h2 id="questions">Questions people ask</h2>
              {post.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </section>
          </div>
        </article>

        <section className={styles.cta} aria-labelledby="cta-title">
          <h2 id="cta-title">Let NeuVault remember the dates.</h2>
          <p>Save a document, organize it with AI, and get reminded before it runs out. Files stay on your device; AI runs online.</p>
          <div className={styles.actions}>
            <DownloadLink className={styles.ctaPrimary} location="blog_post">
              Download NeuVault free
            </DownloadLink>
            <Link className={styles.ctaSecondary} href="/pricing">
              See plans
            </Link>
          </div>
          <small>Mac, Windows, iPhone and Android. No payment method needed to start.</small>
        </section>

        {related.length > 0 ? (
          <section className={styles.section} aria-labelledby="related-title">
            <div className={styles.head}>
              <p className={styles.kicker}>Keep reading</p>
              <h2 id="related-title">Related posts.</h2>
            </div>
            <ul className={blog.posts}>
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/blog/${item.slug}`} className={blog.post}>
                    <Image src={item.cover.src} alt="" width={item.cover.width} height={item.cover.height} sizes="(max-width: 700px) 100vw, 540px" />
                    <span className={blog.postText}>
                      <span className={blog.topic}>{item.topic}</span>
                      <h3>{item.title}</h3>
                      <span className={blog.postMeta}>{readingMinutes(item)} min read</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </main>
  );
}
