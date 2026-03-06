"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import {
  getJobsByCategory,
  getSponsoredJobs,
  getBusinessNameBySlug,
  jobCategories,
} from "../data/job-directory";
import styles from "../styles/recruitment-home.module.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const sponsoredJobs = getSponsoredJobs();

export function RecruitmentHome() {
  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p className={styles.kicker}>Tuyển dụng địa phương</p>
        <h1>Việc làm cho hộ kinh doanh và shop nhỏ</h1>
        <p>
          Tìm công việc phù hợp theo nhóm doanh nghiệp, liên hệ nhanh và xem
          thông tin chi tiết từng đơn vị tuyển dụng.
        </p>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroHead}>
          <h2>Tuyển dụng được tài trợ</h2>
        </div>
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          slidesPerView={1}
          spaceBetween={14}
          loop={sponsoredJobs.length > 1}
          autoplay={
            sponsoredJobs.length > 1
              ? { delay: 3200, disableOnInteraction: false }
              : false
          }
          navigation={sponsoredJobs.length > 1}
          pagination={{ clickable: true }}
        >
          {sponsoredJobs.map((item, index) => (
            <SwiperSlide key={item.id}>
              <article className={styles.jobCard}>
                <Image
                  className={styles.cardMedia}
                  src={item.cover}
                  alt={item.title}
                  width={1200}
                  height={700}
                  sizes="(min-width: 900px) 55vw, 100vw"
                  priority={index === 0}
                  unoptimized
                />
                <div className={styles.cardBody}>
                  <span>{getBusinessNameBySlug(item.businessSlug)}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className={styles.actions}>
                    <Link href={`/tuyen-dung/${item.slug}`}>Xem chi tiết</Link>
                    {item.contactOptions[0] ? (
                      <a href={item.contactOptions[0].href}>
                        {item.contactOptions[0].label}
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className={styles.categorySection}>
        {jobCategories.map((category) => {
          const items = getJobsByCategory(category.slug);
          if (!items.length) return null;

          return (
            <div className={styles.categoryGroup} key={category.slug}>
              <div className={styles.categoryHead}>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
                <Link href={`/tuyen-dung/chuyen-muc/${category.slug}`}>
                  Xem tất cả
                </Link>
              </div>

              <Swiper
                modules={[Navigation]}
                slidesPerView={1}
                spaceBetween={12}
                navigation={items.length > 1}
                breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
              >
                {items.map((item) => (
                  <SwiperSlide key={item.id}>
                    <article className={styles.smallCard}>
                      <Image
                        className={styles.smallMedia}
                        src={item.cover}
                        alt={item.title}
                        width={1000}
                        height={600}
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                        unoptimized
                      />
                      <div className={styles.smallBody}>
                        <span>{getBusinessNameBySlug(item.businessSlug)}</span>
                        <h4>{item.title}</h4>
                        <p>{item.summary}</p>
                        <div className={styles.actions}>
                          <Link href={`/tuyen-dung/${item.slug}`}>Xem chi tiết</Link>
                          {item.contactOptions[0] ? (
                            <a href={item.contactOptions[0].href}>
                              {item.contactOptions[0].label}
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          );
        })}
      </section>
    </section>
  );
}
