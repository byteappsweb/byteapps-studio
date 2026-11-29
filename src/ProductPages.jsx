import { useRef } from "react";
import { ProductContact } from "./ProductContact.jsx";
import { ProductFeatures, ProductIdentity } from "./ProductOverview.jsx";

export const productPages = {
  "/deskwidgets": {
    productId: "deskwidgets",
    title: "DeskWidgets",
    description: "Customize your Mac desktop with DeskWidgets. Try Glass mode, control music, play videos, and keep your tasks and files within reach.",
    accent: "#6241c6",
    intro: "Control music, play videos, and get things done right on your Mac desktop. Give your widgets a translucent finish with Glass mode.",
    compatibility: "Requires macOS 12.4 or later",
    screenshot: "/assets/products/deskwidgets-monochrome.webp",
    screenshotAlt: "A monochrome DeskWidgets layout with a world clock map, music controls, reminders, and system stats",
    featureTitle: "Interactive widgets for your Mac desktop.",
    features: [
      ["Glass mode & custom themes", "Let your wallpaper show through translucent widgets, or make them your own with custom colors, fonts, and sizes."],
      ["Music & lyrics", "Play, pause, skip tracks, and follow along with lyrics from your desktop."],
      ["Mirror, video & photos", "Use your Mac camera as a mirror or snap a photo, play videos, and display favorite photos in refreshed layouts."],
      ["World clock & countdowns", "See local time across cities on a world map and track several upcoming dates in one Countdown widget."],
      ["Notes, tasks & files", "Capture ideas, check off to-dos and reminders, see what's on your calendar, and open files and apps from your desktop."],
      ["Focus & system stats", "Start a Pomodoro timer or stopwatch, play ambient sounds, and see CPU, memory, and network activity at a glance."],
    ],
    setups: [
      {
        title: "Themes & custom colors",
        description: "Match your widgets to your wallpaper and give each one the colors and style you want.",
        screenshot: "/assets/products/deskwidgets-pink.webp",
        alt: "A pink desktop with a to-do list, music player, photo widgets, and matching folder colors",
      },
      {
        title: "Files, notes, to-dos & music",
        description: "Keep the tools you use together, from file shortcuts and reminders to notes and music controls.",
        screenshot: "/assets/products/deskwidgets-blue.webp",
        alt: "A blue desktop with reminders, a file zone, notes, a web widget, and a record player with lyrics",
      },
      {
        title: "Mix and match widgets",
        description: "Arrange clocks, timers, file shortcuts, and music controls around the way you work.",
        screenshot: "/assets/products/deskwidgets-burgundy.webp",
        alt: "A burgundy desktop with clocks, a calculator, a focus timer, and music widgets",
      },
      {
        title: "Widget design concepts",
        description: "An orange concept layout exploring ideas like reading lists, activity tracking, and games.",
        screenshot: "/assets/products/deskwidgets-orange.webp",
        alt: "An orange desktop concept with coffee tracking, a bookshelf, and activity widgets",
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

function ProductSetupGallery({ setups }) {
  const trackRef = useRef(null);

  function moveBySlide(direction) {
    const track = trackRef.current;
    const [first, second] = track.children;
    const step = second.offsetLeft - first.offsetLeft;
    const end = track.scrollWidth - track.clientWidth;
    let destination = track.scrollLeft + direction * step;
    if (direction < 0 && track.scrollLeft <= 1) destination = end;
    if (direction > 0 && track.scrollLeft >= end - 1) destination = 0;
    track.scrollTo({ left: destination });
  }

  return (
    <section className="detail-workspace" id="desktop-setups" aria-labelledby="detail-setups-title">
      <div className="detail-setup-header">
        <h2 id="detail-setups-title">Make it your desktop.</h2>
        <div className="detail-setup-controls">
          <button type="button" aria-label="Previous desktop example" aria-controls="detail-setup-track" onClick={() => moveBySlide(-1)}>←</button>
          <button type="button" aria-label="Next desktop example" aria-controls="detail-setup-track" onClick={() => moveBySlide(1)}>→</button>
        </div>
      </div>
      <div className="detail-setup-track" id="detail-setup-track" ref={trackRef} role="group" aria-label="Desktop examples" tabIndex={0}>
        {setups.map((setup) => (
          <figure className="detail-setup" key={setup.title}>
            <img src={setup.screenshot} alt={setup.alt} width="1200" height="750" loading="lazy" decoding="async" />
            <figcaption>
              <h3>{setup.title}</h3>
              <p>{setup.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ProductPage({ page, product, onSupport }) {
  return <main className="detail-page detail-page--app" id="top" style={{ "--product-accent": page.accent }}>
    <div className="detail-breadcrumb"><a href="/#apps">← All apps</a></div>
    <section className="detail-hero" aria-labelledby="detail-title">
      <ProductIdentity product={product} />
      <p className="detail-tagline">{product.tagline}</p>
      <p className="detail-intro">{page.intro}</p>
      <div className="detail-actions">
        <a className="detail-button" href={product.appStoreHref} target="_blank" rel="noopener noreferrer">Download on the App Store <span aria-hidden="true">↗</span></a>
        {product.websiteHref && (
          <a className="detail-text-link" href={product.websiteHref} target="_blank" rel="noopener noreferrer">Visit product website <span aria-hidden="true">↗</span></a>
        )}
      </div>
      <p className="detail-availability">For Mac · Free download with in-app purchases</p>
      <img className="detail-product-shot" src={page.screenshot} alt={page.screenshotAlt ?? `${product.name} showing its desktop workspace`} width="1600" height="1000" fetchPriority="high" />
      <div className="detail-preview-caption"><span>{page.compatibility}</span><a className="detail-text-link" href="#features">Explore the features <span aria-hidden="true">↓</span></a></div>
    </section>
    <ProductFeatures title={page.featureTitle} features={page.features} />
    {page.setups && <ProductSetupGallery setups={page.setups} />}
    <ProductContact onSupport={onSupport} />
  </main>;
}
