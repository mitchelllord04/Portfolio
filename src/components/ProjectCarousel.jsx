import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import farm from "../assets/BleatBook/farm.jpg";
import diagram from "../assets/Malloc/cover.png";
import splashscreen from "../assets/SpendWise/logo.pdf";

export default function FeaturedProjectsCarousel() {
  const navigate = useNavigate();

  const slides = useMemo(
    () => [
      {
        title: "BleatBook",
        blurb:
          "Full-stack livestock management platform with Firebase auth, dashboards, and analytics—used by a real farm.",
        href: "/BleatBookDetails",
        img: farm,
        alt: "BleatBook screenshot",
        cta: "View BleatBook",
      },
      {
        title: "Memory Allocator",
        blurb:
          "Custom malloc/free in C with splitting, coalescing, and alignment—debugged and validated with GDB.",
        href: "/MallocDetails",
        img: diagram,
        alt: "Memory allocator diagram",
        cta: "View Allocator",
      },
      {
        title: "SpendWise",
        blurb:
          "Android finance app built in an Agile team with Firebase + an AI chatbot for summaries and insights.",
        href: "/SpendWiseDetails",
        img: splashscreen,
        alt: "SpendWise dashboard screen",
        cta: "View SpendWise",
      },
    ],
    [],
  );

  return (
    <section className="featured-carousel">
      <div className="d-flex align-items-end justify-content-between mb-3">
        <h2 className="m-0">Featured Projects</h2>
        <button
          className="btn btn-sm btn-outline-secondary"
          type="button"
          onClick={() => navigate("/projects")}
        >
          View all
        </button>
      </div>

      <Swiper
        modules={[Autoplay, Pagination, A11y]}
        slidesPerView={1}
        spaceBetween={16}
        speed={1000}
        loop
        autoplay={{
          delay: 2800,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true }}
        style={{ borderRadius: "1.25rem" }}
      >
        {slides.map((s) => (
          <SwiperSlide key={s.title}>
            <button
              type="button"
              className="featured-slide"
              onClick={() => navigate(s.href)}
            >
              <div className="featured-media">
                <img src={s.img} alt={s.alt} loading="lazy" />
              </div>

              <div className="featured-overlay">
                <div className="featured-text">
                  <h3 className="m-0">{s.title}</h3>
                  <p className="m-0">{s.blurb}</p>
                </div>

                <span className="featured-cta">{s.cta} →</span>
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
