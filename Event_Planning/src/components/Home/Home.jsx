"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import { regions } from "../../data/regions";

const villas = [
    {
        name: "Villa Luna",
        location: "Greece · Mountains",
        image: "/design/image_8.webp",
        details: "11 guests · 6 bedrooms · 400 m²",
        price: "€240",
        id: 1,
    },
    {
        name: "Villa Tosco",
        location: "Italy · Mountains",
        image: "/design/image_5.webp",
        details: "8 guests · 8 bedrooms · 450 m²",
        price: "€300",
        id: 2,
    },
    {
        name: "Aphrodite",
        location: "Greece · Seaside",
        image: "/design/image_4.webp",
        details: "12 guests · 6 bedrooms · 500 m²",
        price: "€200",
        id: 3,
    },
];

const experiences = [
    {
        title: "Seafront",
        image: "/design/image_2.webp",
        detail: "Wake up beside the water",
    },
    {
        title: "Pet friendly",
        image: "/design/image_3.webp",
        detail: "Bring every member of the family",
    },
    {
        title: "Boat mooring",
        image: "/design/image_4.webp",
        detail: "Your next island is just offshore",
    },
    {
        title: "Electric car",
        image: "/design/image_5.webp",
        detail: "Thoughtful details, built in",
    },
    {
        title: "Fitness & wellness",
        image: "/design/image_6.webp",
        detail: "Make room for a slower routine",
    },
];

const steps = [
    ["01", "Discover", "Explore handpicked mountain chalets and seaside residences across Greece and Italy."],
    ["02", "Personalize", "Request boat moorings, EV charging, or pet-friendly arrangements for your group."],
    ["03", "Arrive", "Enjoy private check-in and a welcoming home, ready for your stay."],
    ["04", "Become a host", "Partner with us for thoughtful guest curation and attentive property care."],
];

const reviews = [
    {
        name: "Elena Rostova",
        stay: "Stayed at Villa Luna",
        quote: "From the mountain views to the effortless check-in, Villa Luna gave our family an unforgettable week in Greece.",
    },
    {
        name: "Marco Bellini",
        stay: "Stayed at Villa Tosco",
        quote: "The panoramic bedrooms made Villa Tosco feel like our own alpine sanctuary.",
    },
    {
        name: "Sophia Lindqvist",
        stay: "Stayed at Aphrodite",
        quote: "Having a private boat mooring below the terrace turned every morning into a spontaneous island trip.",
    },
    {
        name: "Nikos Papadakis",
        stay: "Villa host partner",
        quote: "Joining Luxury Rental connected our coastal home with respectful, design-minded travelers.",
    },
];

export default function Home() {
    const [activeRegion, setActiveRegion] = useState(0);
    const [formMessage, setFormMessage] = useState("");

    useEffect(() => {
        const revealItems = document.querySelectorAll(".reveal-item");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (reduceMotion || !("IntersectionObserver" in window)) {
            revealItems.forEach((item) => item.classList.add("is-visible"));
            return undefined;
        }

        document.documentElement.classList.add("motion-ready");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
        );

        revealItems.forEach((item) => observer.observe(item));

        let frame = 0;
        const heroImage = document.querySelector(".hero-photo img");
        const updateParallax = () => {
            if (!frame) {
                frame = window.requestAnimationFrame(() => {
                    const offset = Math.min(window.scrollY * 0.1, 64);
                    if (heroImage) {
                        heroImage.style.transform = `translate3d(0, ${offset}px, 0)`;
                    }
                    frame = 0;
                });
            }
        };
        window.addEventListener("scroll", updateParallax, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", updateParallax);
            if (frame) window.cancelAnimationFrame(frame);
            document.documentElement.classList.remove("motion-ready");
        };
    }, []);

    function handleInquiry(event) {
        event.preventDefault();
        setFormMessage("Thanks for your interest. This demo form is not connected to a booking service yet.");
    }

    return (
        <main className="landing" id="top">
            <section className="hero-section section-shell">
                <div className="hero-intro reveal-item is-visible">
                    <h1>Be our guest in Europe&apos;s finest private villas</h1>
                    <p>
                        Live beautifully in curated mountain chalets and seafront estates
                        across Greece and Italy, made for unhurried stays.
                    </p>
                </div>

                <div className="hero-frame reveal-item is-visible">
                    <div className="hero-wordmark">LUXURY RENTAL</div>
                    <div className="hero-photo">
                        <img
                            src="/design/image_1.webp"
                            alt="A cliffside villa and infinity pool overlooking the sea at dusk"
                            fetchPriority="high"
                        />
                        <div className="hero-shade" />
                        <div className="hero-action">
                            <span className="eyebrow-pill">142 CURATED RESIDENCES · GREECE &amp; ITALY</span>
                            <a className="button button-primary" href="#villas">
                                Explore top villas <FiArrowUpRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-shell" id="specialities">
                <div className="section-heading reveal-item">
                    <span className="eyebrow">A stay with more</span>
                    <h2>Considered down to the last detail</h2>
                    <p>
                        Every residence is vetted for signature amenities, from private
                        boat moorings to thoughtful wellness spaces.
                    </p>
                </div>
                <div className="experience-grid">
                    {experiences.map((experience, index) => (
                        <Link
                            className={`experience-card experience-card-${index + 1} reveal-item reveal-delay-${Math.min(index + 1, 4)}`}
                            href="/villas"
                            key={experience.title}
                        >
                            <img src={experience.image} alt="" loading="lazy" />
                            <span className="experience-caption">
                                <span>
                                    <strong>{experience.title}</strong>
                                    <small>{experience.detail}</small>
                                </span>
                                <span className="round-arrow"><FiArrowUpRight aria-hidden="true" /></span>
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="process-band">
                <div className="section-shell process-layout">
                    <div className="process-intro reveal-item">
                        <span className="eyebrow">The art of a good stay</span>
                        <h2>From first look to feeling at home</h2>
                        <p>
                            A considered journey, with the little things taken care of
                            before you arrive.
                        </p>
                    </div>
                    <div className="process-grid">
                        {steps.map(([number, title, description], index) => (
                            <article className={`process-step reveal-item reveal-delay-${index + 1}`} key={number}>
                                <span className="step-number">{number}</span>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-shell about-editorial" id="about">
                <div className="about-photo reveal-item">
                    <img src="/design/image_3.webp" alt="Friends sharing a moment on a sunlit seaside terrace" loading="lazy" />
                    <div className="image-note">A slower kind of somewhere</div>
                </div>
                <div className="about-statement reveal-item reveal-delay-1">
                    <span className="eyebrow">A note from us</span>
                    <h2>Not just a place to stay. A place to belong.</h2>
                    <p>
                        We seek out homes with a sense of place: architecture that
                        belongs, views that stay with you, and hosts who know the
                        meaning of a warm welcome.
                    </p>
                    <Link className="text-link" href="/aboutus">The way we see it <FiArrowUpRight aria-hidden="true" /></Link>
                </div>
                <div className="about-stat reveal-item reveal-delay-2">
                    <strong>142<span>+</span></strong>
                    <p>handpicked mountain and coastal homes</p>
                    <img src="/design/image_7.webp" alt="A guest unwinding beside a private villa pool" loading="lazy" />
                </div>
            </section>

            <section className="section-shell villa-section" id="villas">
                <div className="section-heading section-heading-split reveal-item">
                    <div>
                        <span className="eyebrow">A few favourites</span>
                        <h2>Places that stay with you</h2>
                    </div>
                    <Link className="text-link" href="/villas">View all villas <FiArrowUpRight aria-hidden="true" /></Link>
                </div>
                <div className="villa-showcase">
                    {villas.map((villa, index) => (
                        <article className={`villa-card reveal-item reveal-delay-${index + 1}`} key={villa.id}>
                            <Link className="villa-image" href={`/villa/${villa.id}`} aria-label={`View ${villa.name}`}>
                                <img src={villa.image} alt={`${villa.name}, a private villa in ${villa.location.split(" · ")[0]}`} loading="lazy" />
                                <span className="image-index">0{index + 1} / 03</span>
                                <span className="villa-image-arrow"><FiArrowUpRight aria-hidden="true" /></span>
                            </Link>
                            <div className="villa-details">
                                <div>
                                    <span className="eyebrow">{villa.location}</span>
                                    <h3><Link href={`/villa/${villa.id}`}>{villa.name}</Link></h3>
                                    <p>{villa.details}</p>
                                </div>
                                <div className="villa-price"><strong>{villa.price}</strong><span> / night</span></div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="section-shell region-section" id="regions">
                <div className="section-heading reveal-item">
                    <span className="eyebrow">Find your elsewhere</span>
                    <h2>Four corners of a slower world</h2>
                </div>
                <div className="region-layout">
                    <div className="region-preview reveal-item">
                        <img
                            key={regions[activeRegion].image}
                            src={regions[activeRegion].image}
                            alt={`${regions[activeRegion].name} villa landscape`}
                            loading="lazy"
                        />
                        <span className="region-badge">{regions[activeRegion].badge}</span>
                    </div>
                    <div className="region-list reveal-item reveal-delay-1">
                        {regions.map((region, index) => (
                            <button
                                aria-pressed={activeRegion === index}
                                className={`region-row ${activeRegion === index ? "is-active" : ""}`}
                                key={region.name}
                                onClick={() => setActiveRegion(index)}
                                onMouseEnter={() => setActiveRegion(index)}
                                onFocus={() => setActiveRegion(index)}
                                type="button"
                            >
                                <span>
                                    <strong>{region.name}</strong>
                                    <small>{region.description}</small>
                                </span>
                                <FiArrowUpRight aria-hidden="true" className="region-arrow" />
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="review-band">
                <div className="section-shell review-layout">
                    <div className="review-intro reveal-item">
                        <span className="eyebrow">Kind words, remembered</span>
                        <h2>Good stays make good stories.</h2>
                        <div className="review-rating">
                            <span aria-label="5 out of 5 stars" className="rating-stars" role="img">
                                {Array.from({ length: 5 }, (_, index) => <FiStar aria-hidden="true" fill="currentColor" key={index} />)}
                            </span>
                            <small>Guest notes from across our collection</small>
                        </div>
                    </div>
                    {reviews.map((review, index) => (
                        <article className={`review-card reveal-item reveal-delay-${Math.min(index + 1, 4)}`} key={review.name}>
                            <span className="quote-mark" aria-hidden="true">"</span>
                            <p>{review.quote}</p>
                            <div className="review-author">
                                <span className="review-avatar" aria-hidden="true">
                                    {review.name.split(" ").map(n => n[0]).join("")}
                                </span>
                                <span>
                                    <strong>{review.name}</strong>
                                    <small>{review.stay}</small>
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="section-shell inquiry-section" id="contact">
                <div className="inquiry-copy reveal-item">
                    <span className="eyebrow">Your story starts here</span>
                    <h2>Tell us what you’re dreaming of.</h2>
                    <p>Share a little about your stay and our team will help you find the right place.</p>
                </div>
                <form className="inquiry-form reveal-item reveal-delay-1" onSubmit={handleInquiry}>
                    <label className="form-line">
                        <span>Hello, I’m</span>
                        <input aria-label="Your name" autoComplete="name" name="name" placeholder="Your name" required />
                        <span>and I’m interested in</span>
                        <select aria-label="Villa or enquiry type" name="interest">
                            <option>Villa Luna</option>
                            <option>Villa Tosco</option>
                            <option>Aphrodite</option>
                            <option>Becoming a host</option>
                        </select>
                    </label>
                    <label className="form-line">
                        <span>You can reach me at</span>
                        <input aria-label="Email address" autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
                    </label>
                    <label className="form-line form-message">
                        <span>A few notes</span>
                        <textarea aria-label="Your message" name="message" placeholder="Preferred dates, guests, or anything else we should know" rows="3" />
                    </label>
                    <div className="form-submit">
                        <button className="button button-primary" type="submit">Send an enquiry <FiArrowUpRight aria-hidden="true" /></button>
                        <p aria-live="polite" className="form-feedback">{formMessage}</p>
                    </div>
                </form>
            </section>
        </main>
    );
}
