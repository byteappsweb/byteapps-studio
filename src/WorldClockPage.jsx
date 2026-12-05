import { ProductContact } from "./ProductContact.jsx";
import { Fragment } from "react";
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

const widgetStyles = [
  { name: "Daylight Map", image: "daylight-map", wide: true, alt: "Local times plotted over the sunlit and shaded halves of a world map" },
  { name: "Pixel", image: "pixel", alt: "A dotted globe with a night clock for Los Angeles" },
  { name: "Flag", image: "flag", alt: "US flags beside local clocks for Los Angeles and New York" },
  { name: "Quad Grid", image: "quad-grid", alt: "Four city times arranged in a two-by-two grid" },
  { name: "Next Sunrise", image: "next-sunrise", alt: "Next sunrise time for Shanghai on a blue Local Tool widget" },
  { name: "Work Hours", image: "work-hours", wide: true, alt: "Four horizontal timelines comparing working hours across cities" },
  { name: "City Card", image: "city-card", wide: true, alt: "Shanghai’s local time, skyline, and daylight curve" },
  { name: "Columns", image: "columns", wide: true, alt: "Four vertical city clocks colored by time of day" },
];

const cityTools = [
  { id: "forecast", name: "Local weather", sample: "Shenzhen", detail: "Check the local temperature and seven-day forecast before you pack.", alt: "Shenzhen weather card and daily forecast with highs and lows" },
  { id: "solar", name: "Sunrise & sunset", sample: "Shenzhen", detail: "Follow the sun’s path and see how much daylight is left in the city.", alt: "Solar curve above a 06:49 sunrise and 17:39 sunset in Shenzhen" },
  { id: "holidays", name: "Local holidays", sample: "New York", detail: "Pick a month to see which dates are public holidays at your destination.", alt: "A New York calendar with Christmas Day marked on December 25" },
  { id: "currency", name: "Currency converter", sample: "Chinese yuan to Brazilian reais", detail: "Enter an amount, switch currencies, and check the reference rate and its date.", alt: "Example conversion from yuan to reais with the dated European Central Bank rate" },
  { id: "emergency", name: "Emergency contacts", sample: "Paris", detail: "Find the local numbers for police, fire, or medical help, together with the official source.", alt: "Paris emergency directory with separate service numbers and a French government source" },
];

const clockFeatures = [
  ["Compare times before you call", "Open the time converter and move the dial to see what time it will be across your cities."],
  ["Make a city list your own", "Search for cities, put them in the order you want, and open any city to see its daylight, local date, and tools."],
  ["Save a widget preset", "Keep city lists, colors, and clock styles together in My Widgets, then choose a preset from Edit Widget on your Home Screen."],
  ["Check the time from more places", <>Add a clock to your <a href="/world-clock/faq#lock-screen">Lock Screen</a>, or use a small widget in <a href="/world-clock/faq#standby">StandBy on iPhone</a>.</>],
];

function WidgetGallery() {
  return <section className="clock-showcase" id="widgets" aria-labelledby="clock-widgets-title">
    <h2 id="clock-widgets-title">More Home Screen widgets</h2>
    <div className="clock-style-grid">
      {widgetStyles.map(({ name, image, wide, alt }) => <figure key={image} className={wide ? "clock-style-wide" : undefined}>
        <img src={assets + "/" + image + ".webp"} alt={alt} width={wide ? 676 : 316} height="316" loading="lazy" />
        <figcaption>{name}</figcaption>
      </figure>)}
    </div>
  </section>;
}

function CityTools() {
  return <section className="clock-showcase clock-tools" id="city-tools" aria-labelledby="clock-tools-title">
    <h2 id="clock-tools-title">City tools</h2>
    <fieldset className="clock-tool-picker" aria-labelledby="clock-tools-title">
      {cityTools.map(({ id, name, sample, detail, alt }, index) => <Fragment key={id}>
        <input className="clock-tool-radio" type="radio" name="city-tool" id={"pick-" + id} defaultChecked={index === 0} aria-controls={"preview-" + id} />
        <label htmlFor={"pick-" + id} style={{ gridRow: index + 1 }}>{name}<span aria-hidden="true">→</span></label>
        <figure id={"preview-" + id} className={"clock-tool-panel tool-" + id}>
          <div className="clock-tool-picture"><img src={assets + "/tool-" + id + ".webp"} alt={alt} loading="lazy" /></div>
          <figcaption><strong>{sample}</strong><p>{detail}</p></figcaption>
        </figure>
      </Fragment>)}
    </fieldset>
  </section>;
}

export function WorldClockPage({ onSupport }) {
  return <main className="detail-page clock-page" id="top">
    <div className="detail-breadcrumb"><a href="/#apps">← All apps</a></div>
    <section className="detail-hero clock-hero" aria-labelledby="detail-title">
      <div className="clock-copy">
        <ProductIdentity product={worldClockProduct} />
        <p className="detail-tagline">{worldClockProduct.tagline}</p>
        <p className="detail-intro">{worldClockProduct.description}</p>
        <div className="detail-actions">
          <a className="detail-button" href="#widgets">Browse widgets <span aria-hidden="true">↓</span></a>
          <a className="detail-text-link" href="#city-tools">Explore city tools <span aria-hidden="true">↓</span></a>
        </div>
        <p className="detail-availability">For iPhone and iPad · iOS / iPadOS 18 or later</p>
      </div>
      <figure className="clock-display">
        <ClockFaces />
        <figcaption>World Lights · City Illustration · Flip Clock</figcaption>
      </figure>
    </section>
    <WidgetGallery />
    <CityTools />
    <ProductFeatures title="Use World Clock beyond the gallery" features={clockFeatures} />
    <div className="clock-guide-link"><a className="detail-text-link" href="/world-clock/faq#add-widget">How to add a widget <span aria-hidden="true">→</span></a></div>
    <ProductContact faqHref="/world-clock/faq" onSupport={onSupport} />
  </main>;
}
