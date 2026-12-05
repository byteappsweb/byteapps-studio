import { useRef, useState } from "react";
import { ProductContact } from "./ProductContact.jsx";
import { ProductFeatures, ProductIdentity } from "./ProductOverview.jsx";

import { WorldClockPage, worldClockPage } from "./WorldClockPage.jsx";

export const productPages = {
  "/world-clock": worldClockPage,
  "/deskwidgets": {
    productId: "deskwidgets",
    title: "DeskWidgets",
    description: "Customize your Mac desktop with DeskWidgets. Try Glass mode, control music, play videos, and keep your tasks and files within reach.",
    accent: "#6241c6",
    tagline: "Interactive widgets for Mac.",
    availability: "Free download · In-app purchases",
    compatibility: "Requires macOS 12.4 or later",
    featureTitle: "Widget highlights",
    compactFeatures: true,
    features: [
      ["Glass & themes", "Translucent widgets and custom colors.", "layers-intersect"],
      ["Music & lyrics", "Control playback and follow lyrics.", "music"],
      ["Mirror, photos & video", "Use your camera and display photos or videos.", "camera"],
      ["Clocks & countdowns", "See world time and track multiple dates.", "world"],
      ["Notes, tasks & files", "Jot notes, tick off tasks, and open files.", "checklist"],
      ["Focus & system stats", "Pomodoro, ambient sounds, and CPU activity.", "activity"],
    ],
    screenshots: [
      {
        title: "Monochrome desktop",
        src: "/assets/products/deskwidgets-monochrome.webp",
        alt: "A monochrome DeskWidgets layout with a world clock map, music controls, reminders, and system stats",
      },
      {
        title: "Themes & custom colors",
        src: "/assets/products/deskwidgets-pink.webp",
        alt: "A pink desktop with a to-do list, music player, photo widgets, and matching folder colors",
      },
      {
        title: "Files, notes, to-dos & music",
        src: "/assets/products/deskwidgets-blue.webp",
        alt: "A blue desktop with reminders, a file zone, notes, a web widget, and a record player with lyrics",
      },
      {
        title: "Mix and match widgets",
        src: "/assets/products/deskwidgets-burgundy.webp",
        alt: "A burgundy desktop with clocks, a calculator, a focus timer, and music widgets",
      },
      {
        title: "Purple desktop",
        src: "/assets/products/deskwidgets-purple.webp",
        alt: "A purple desktop with a to-do list, lyrics, a calculator, and a Pomodoro timer",
      },
      {
        title: "Widget design concepts",
        src: "/assets/products/deskwidgets-orange.webp",
        alt: "An orange desktop concept with coffee tracking, a bookshelf, and activity widgets",
        caption: "Concept preview",
      },
    ],
  },
  "/desktop-organizer": {
    productId: "organizer",
    title: "Desktop Organizer",
    description: "Give your Mac desktop a little order. Organize files in File Zones, launch apps from App Zones, and customize your layout with Desktop Organizer.",
    accent: "#b84a12",
    intro: "Bring order to a busy desktop with File Zones and App Zones. Group what belongs together, keep it in view, and get back to your work.",
    compatibility: "Requires macOS 12.0 or later",
    screenshot: "/assets/products/organizer-detail.jpg",
    featureTitle: "A place for your files and apps.",
    features: [
      ["File Zones", "Group files and folders into dedicated areas, with room for each project."],
      ["App Zones", "Keep frequently used apps together and launch them from your desktop."],
      ["Quick file access", "Bring files from the folders you use into reach, with less navigating."],
      ["Flexible layouts", "Resize and move zones to fit the way you use your desktop."],
      ["Themes & personal touches", "Choose a zone style and add decorative elements to your workspace."],
      ["Compact when you need it", "Collapse zones to make room, and expand them when it is time to work."],
    ],
  },
};

function ProductScreenshotGallery({ screenshots }) {
  const trackRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  function showSlide(index) {
    const track = trackRef.current;
    track.scrollTo({ left: index * track.clientWidth });
  }

  function moveBySlide(direction) {
    showSlide((activeSlide + direction + screenshots.length) % screenshots.length);
  }

  function updateActiveSlide(event) {
    const { clientWidth, scrollLeft } = event.currentTarget;
    if (clientWidth > 0) {
      const nearestSlide = Math.round(scrollLeft / clientWidth);
      setActiveSlide(Math.max(0, Math.min(nearestSlide, screenshots.length - 1)));
    }
  }

  function handleTrackKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    moveBySlide(event.key === "ArrowLeft" ? -1 : 1);
  }

  return (
    <div className="detail-gallery" id="desktop-setups" role="group" aria-roledescription="carousel" aria-label="DeskWidgets screenshots">
      <div className="detail-gallery-track" id="detail-gallery-track" ref={trackRef} role="group" aria-label="Screenshot slides" tabIndex={0} onScroll={updateActiveSlide} onKeyDown={handleTrackKeyDown}>
        {screenshots.map((screenshot, index) => (
          <figure className="detail-gallery-slide" key={screenshot.src}>
            <img src={screenshot.src} alt={screenshot.alt} width="1600" height="1000"
              loading={index === 0 ? undefined : "lazy"} fetchPriority={index === 0 ? "high" : undefined} draggable={false} />
            {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <div className="detail-gallery-controls" role="group" aria-label="Screenshot controls">
        <button className="detail-gallery-arrow" type="button" aria-label="Previous screenshot" aria-controls="detail-gallery-track" onClick={() => moveBySlide(-1)}><span aria-hidden="true">←</span></button>
        <div className="detail-gallery-dots">
          {screenshots.map((screenshot, index) => (
            <button className="detail-gallery-dot" type="button" key={screenshot.src} aria-label={`${index + 1} of ${screenshots.length}: ${screenshot.title}`}
              aria-current={activeSlide === index ? "true" : undefined} aria-controls="detail-gallery-track" onClick={() => showSlide(index)} />
          ))}
        </div>
        <button className="detail-gallery-arrow" type="button" aria-label="Next screenshot" aria-controls="detail-gallery-track" onClick={() => moveBySlide(1)}><span aria-hidden="true">→</span></button>
      </div>
    </div>
  );
}

export function ProductPage({ page, pathname, product, onSupport }) {
  if (page === worldClockPage) return <WorldClockPage onSupport={onSupport} />;
  return <main className="detail-page detail-page--app" id="top" style={{ "--product-accent": page.accent }}>
    <div className="detail-breadcrumb"><a href="/#apps">← All apps</a></div>
    <section className="detail-hero" aria-labelledby="detail-title">
      <ProductIdentity product={product} />
      <p className="detail-tagline">{page.tagline ?? product.tagline}</p>
      {page.intro && <p className="detail-intro">{page.intro}</p>}
      <div className="detail-actions">
        <a className="detail-button" href={product.appStoreHref} target="_blank" rel="noopener noreferrer">Download on the App Store <span aria-hidden="true">↗</span></a>
        {product.websiteHref && (
          <a className="detail-text-link" href={product.websiteHref} target="_blank" rel="noopener noreferrer">Visit product website <span aria-hidden="true">↗</span></a>
        )}
      </div>
      <p className="detail-availability">{page.availability ?? "For Mac · Free download with in-app purchases"}</p>
      {page.screenshots ? <ProductScreenshotGallery screenshots={page.screenshots} /> : (
        <img className="detail-product-shot" src={page.screenshot} alt={`${product.name} showing its desktop workspace`} width="1600" height="1000" fetchPriority="high" />
      )}
      <div className="detail-preview-caption"><span>{page.compatibility}</span><a className="detail-text-link" href="#features">Explore the features <span aria-hidden="true">↓</span></a></div>
    </section>
    <ProductFeatures title={page.featureTitle} features={page.features} compact={page.compactFeatures} />
    <ProductContact faqHref={`${pathname}/faq`} onSupport={onSupport} />
  </main>;
}
