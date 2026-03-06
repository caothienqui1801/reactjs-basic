import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getBusinessNameBySlug,
  getJobBySlug,
  getJobCategoryBySlug,
  getRelatedJobs,
} from "@/modules/directory/data/job-directory";
import styles from "@/modules/directory/styles/recruitment-detail.module.scss";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) {
    return {
      title: "Không tìm thấy tin tuyển dụng - Gốc Nhỏ",
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${job.title} - Tuyển dụng Gốc Nhỏ`,
    description: job.summary,
    alternates: { canonical: `/tuyen-dung/${job.slug}` },
    openGraph: {
      title: job.title,
      description: job.summary,
      images: [job.cover],
      type: "article",
    },
  };
}

export default async function RecruitmentDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const category = getJobCategoryBySlug(job.categorySlug);
  const related = getRelatedJobs(job, 6);
  const businessName = getBusinessNameBySlug(job.businessSlug);

  return (
    <article className={styles.wrap}>
      <header className={styles.header}>
        <p className={styles.breadcrumb}>
          <Link href="/tuyen-dung">Tuyển dụng</Link>
          {" / "}
          {category ? (
            <Link href={`/tuyen-dung/chuyen-muc/${category.slug}`}>{category.name}</Link>
          ) : (
            "Danh mục"
          )}
        </p>
        <h1>{job.title}</h1>
        <div className={styles.meta}>
          <span>{businessName}</span>
          <span>{job.location}</span>
          <span>{job.salary}</span>
          <span>{job.employmentType}</span>
        </div>
      </header>

      <Image
        className={styles.cover}
        src={job.cover}
        alt={job.title}
        width={1200}
        height={700}
        sizes="(min-width: 900px) 900px, 100vw"
        unoptimized
        priority
      />

      <section className={styles.section}>
        <h2>Mô tả công việc</h2>
        <p>{job.summary}</p>
      </section>

      <section className={styles.section}>
        <h2>Yêu cầu</h2>
        <ul>
          {job.requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Quyền lợi</h2>
        <ul>
          {job.benefits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Liên hệ</h2>
        <div className={styles.actions}>
          {job.contactOptions.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <Link href={`/doanh-nghiep/${job.businessSlug}`}>Xem doanh nghiệp</Link>
        </div>
      </section>

      {related.length ? (
        <section className={styles.relatedSection}>
          <h2>Tuyển dụng liên quan</h2>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <article key={item.id} className={styles.relatedCard}>
                <Image
                  className={styles.relatedMedia}
                  src={item.cover}
                  alt={item.title}
                  width={900}
                  height={560}
                  sizes="(min-width: 900px) 30vw, 100vw"
                  unoptimized
                />
                <div className={styles.relatedBody}>
                  <h3>
                    <Link href={`/tuyen-dung/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p>{item.summary}</p>
                  <span>{getBusinessNameBySlug(item.businessSlug)}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
