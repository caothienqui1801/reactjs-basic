import Image from "next/image";
import Link from "next/link";
import type { JobCategory, JobPost } from "../data/job-directory";
import { getBusinessNameBySlug } from "../data/job-directory";
import styles from "../styles/recruitment-category.module.scss";

type Props = {
  category: JobCategory;
  jobs: JobPost[];
};

export function RecruitmentCategoryView({ category, jobs }: Props) {
  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p>Danh mục tuyển dụng</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </header>

      <div className={styles.grid}>
        {jobs.map((job) => (
          <article key={job.id} className={styles.card}>
            <Image
              className={styles.media}
              src={job.cover}
              alt={job.title}
              width={1000}
              height={600}
              sizes="(min-width: 1100px) 30vw, (min-width: 768px) 48vw, 100vw"
              unoptimized
            />
            <div className={styles.body}>
              <span>{getBusinessNameBySlug(job.businessSlug)}</span>
              <h2>{job.title}</h2>
              <p>{job.summary}</p>
              <div className={styles.actions}>
                <Link href={`/tuyen-dung/${job.slug}`}>Xem chi tiết</Link>
                {job.contactOptions[0] ? (
                  <a href={job.contactOptions[0].href}>
                    {job.contactOptions[0].label}
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
