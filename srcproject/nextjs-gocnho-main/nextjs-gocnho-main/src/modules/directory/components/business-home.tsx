"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
  businessDirectoryCategories,
  getBusinessesByCategory,
  getSupporterBusinesses,
} from "../data/business-directory";
import styles from "../styles/business-home.module.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const supporters = getSupporterBusinesses();

export function BusinessHome() {
  return (
    <section className={styles.wrap}>
      <header className={styles.header}>
        <p className={styles.kicker}>Doanh nghiệp địa phương</p>
        <h1>Danh bạ doanh nghiệp Trà Vinh</h1>
        <p>
          Khám phá hộ kinh doanh, shop nhỏ và doanh nghiệp dịch vụ. Bạn có thể
          liên hệ trực tiếp hoặc xem chi tiết danh mục sản phẩm đang kinh doanh.
        </p>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroHead}>
          <h2>Doanh nghiệp ủng hộ nhà phát triển</h2>
        </div>
        {supporters.length ? (
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            spaceBetween={14}
            loop={supporters.length > 1}
            autoplay={
              supporters.length > 1
                ? { delay: 3200, disableOnInteraction: false }
                : false
            }
            navigation={supporters.length > 1}
            pagination={{ clickable: true }}
          >
            {supporters.map((item, index) => (
              <SwiperSlide key={item.id}>
                <article className={styles.supportCard}>
                  <Image
                    className={styles.supportMedia}
                    src={item.banner}
                    alt={item.name}
                    width={1200}
                    height={700}
                    sizes="(min-width: 900px) 55vw, 100vw"
                    priority={index === 0}
                    unoptimized
                  />
                  <div className={styles.supportBody}>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className={styles.actionRow}>
                      <Link href={`/doanh-nghiep/${item.slug}`}>Xem chi tiết</Link>
                      {item.contactOptions?.[0] ? (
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
        ) : null}
      </section>

      <section className={styles.categorySection}>
        {businessDirectoryCategories.map((category) => {
          const items = getBusinessesByCategory(category.slug);
          if (!items.length) return null;

          return (
            <div className={styles.categoryGroup} key={category.slug}>
              <div className={styles.categoryHead}>
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
                <Link href={`/doanh-nghiep/chuyen-muc/${category.slug}`}>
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
                    <article className={styles.businessCard}>
                      <Image
                        className={styles.cardMedia}
                        src={item.banner}
                        alt={item.name}
                        width={1000}
                        height={600}
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                        unoptimized
                      />
                      <div className={styles.cardBody}>
                        <h4>{item.name}</h4>
                        <p>{item.description}</p>
                        <div className={styles.actionRow}>
                          <Link href={`/doanh-nghiep/${item.slug}`}>
                            Xem chi tiết
                          </Link>
                          {item.contactOptions?.[0] ? (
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
