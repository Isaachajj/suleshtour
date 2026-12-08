import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function PageHero({ title, subtitle, image, slides }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const hasSlider = Array.isArray(slides) && slides.length > 1;
  const currentSlide = hasSlider ? slides[activeSlide] : { title, subtitle, image };

  useEffect(() => {
    if (!hasSlider || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [hasSlider, slides]);

  return (
    <section
      className={`site-hero${hasSlider ? ' home-hero' : ''}`}
      style={hasSlider ? undefined : { backgroundImage: `linear-gradient(90deg, rgba(8, 30, 24, .78), rgba(8, 30, 24, .18)), url("${image}")` }}
      aria-label={currentSlide.title}
      aria-roledescription={hasSlider ? 'carousel' : undefined}
    >
      {hasSlider && <>
        <div className="home-hero-slides" aria-hidden="true">
          {slides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt=""
              loading={index === activeSlide ? 'eager' : 'lazy'}
              fetchPriority={index === activeSlide ? 'high' : 'auto'}
              className={`home-hero-image${index === activeSlide ? ' is-active' : ''}`}
            />
          ))}
        </div>
        <div className="home-hero-overlay" aria-hidden="true" />
      </>}

      <div className="site-hero-copy">
        {hasSlider && <span className="home-hero-kicker">{currentSlide.kicker}</span>}
        <h1>{currentSlide.title}</h1>
        {currentSlide.subtitle && <p>{currentSlide.subtitle}</p>}
        {hasSlider && (
          <div className="home-hero-actions">
            <Link className="home-hero-cta" to="/zanzibar-tours">Explore Our Tours</Link>
            <Link className="home-hero-book" to="/request-quote">Book Now</Link>
          </div>
        )}
      </div>

      {hasSlider && <div className="home-hero-dots" aria-label="Choose a slide">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={`home-hero-dot${index === activeSlide ? ' is-active' : ''}`}
            aria-label={`Go to ${slide.title} slide ${index + 1}`}
            aria-current={index === activeSlide ? 'true' : undefined}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>}
    </section>
  );
}
