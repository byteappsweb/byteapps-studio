import { ProductContact } from "./ProductContact.jsx";
import { ProductFeatures, ProductIdentity } from "./ProductOverview.jsx";

const assets = "/assets/products/world-clock";

export const worldClockProduct = {
  id: "world-clock", platform: "iPhone & iPad", name: "World Clock - Desktop Widgets",
  tagline: "Is it a good time to call?",
  description: "See daylight and local time in the cities you care about. Keep them on your Home Screen with illustrated clocks, flip digits, or a world map.",
  icon: assets + "/icon.png", href: "/world-clock", accent: "sage", action: "Explore the app",
};

export const worldClockPage = {
  productId: worldClockProduct.id,
  title: worldClockProduct.name,
  description: worldClockProduct.description,
};

export function ClockFaces() {
  return <div className="clock-faces">
    <img className="clock-map" src={assets + "/world-lights.webp"} alt="World Lights widget with four city times below a day and night map" width="676" height="316" />
    <img src={assets + "/illustration.webp"} alt="Illustrated Shenzhen skyline clock" width="564" height="564" />
    <img src={assets + "/flip.webp"} alt="Two rows of amber flip digits for Shenzhen and Paris" width="564" height="564" />
  </div>;
}

const features = [
  ["Daylight across cities", "Follow the sun across the world map. Your city list shows the local date, time difference, and working hours, even when it is already tomorrow overseas."],
  ["Clocks for your Home Screen", "Choose a map, a city illustration, or a flip clock. Set the cities and colors, then save the combination as a widget preset."],
  ["Sunrise and weather", "Look up sunrise and sunset for a city, then check its local forecast before making plans."],
  ["Travel essentials", "Check local holidays, convert currencies with reference exchange rates, and find emergency phone numbers for your destination."],
];

export function WorldClockPage({ onSupport }) {
  return <main className="detail-page clock-page" id="top">
    <div className="detail-breadcrumb"><a href="/#apps">← All apps</a></div>
    <section className="detail-hero clock-hero" aria-labelledby="detail-title">
      <div className="clock-copy">
        <ProductIdentity product={worldClockProduct} />
        <p className="detail-tagline">{worldClockProduct.tagline}</p>
        <p className="detail-intro">{worldClockProduct.description}</p>
        <div className="detail-actions"><a className="detail-button" href="/world-clock/faq#add-widget">How to add a widget <span aria-hidden="true">→</span></a></div>
        <p className="detail-availability">For iPhone and iPad · iOS / iPadOS 18 or later</p>
      </div>
      <figure className="clock-display">
        <ClockFaces />
        <figcaption>World Lights · City Illustration · Flip Clock</figcaption>
      </figure>
    </section>
    <ProductFeatures title="Local time and local context" features={features} />
    <ProductContact faqHref="/world-clock/faq" onSupport={onSupport} />
  </main>;
}
