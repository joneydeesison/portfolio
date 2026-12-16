/*
  ============================================================
  PORTFOLIO CONTENT — edit this file to change your work section
  ============================================================
  - Categories show on the page in the order listed here.
  - Each category is one slider row. Videos show in the order listed.
  - "tags" are the description words shown above each video.
  - "ratio" is the video shape: "9:16" (vertical), "16:9" (horizontal),
    "4:5" or "3:4" (VSL / feed). Keep it matching the real video.
  - "file" is the video name inside the /videos folder.
    The preview image uses the same name inside /posters.
*/
window.PORTFOLIO = [
  {
    id: "short-form",
    title: "Short-Form",
    blurb: "Vertical edits built to stop the scroll and hold attention to the last second.",
    videos: [
      { file: "iclosed-street", ratio: "9:16", tags: ["Street intro", "Software demo", "Captions"] },
      { file: "iclosed-software", ratio: "9:16", tags: ["Software intro", "UI animation", "Captions"] },
      { file: "thinks-media", ratio: "9:16", tags: ["Animated graphics", "Creator education", "Typography"] },
      { file: "all-in-one", ratio: "9:16", tags: ["Data graphics", "Kinetic type", "Social edit"] },
      { file: "lead-generation", ratio: "9:16", tags: ["On-location presenter", "Motion graphics", "CTA"] },
      { file: "creator-rewards", ratio: "9:16", tags: ["Talking head", "Data overlays", "Captions"] }
    ]
  },
  {
    id: "long-form",
    title: "Long-Form",
    blurb: "Structured YouTube and explainer edits that keep viewers watching past the first minute.",
    videos: [
      { file: "motion-creators", ratio: "16:9", tags: ["Talking head", "Motion graphics", "Community walkthrough"] },
      { file: "monk-ai", ratio: "16:9", tags: ["Presenter-led explainer", "Chapter graphics"] },
      { file: "creator-growth", ratio: "16:9", tags: ["Talking head", "Client examples", "On-screen metrics"] }
    ]
  },
  {
    id: "construction-real-estate",
    title: "Construction / Real Estate Ads",
    blurb: "Property tours and contractor ads that make a space, a crew, and a result easy to picture.",
    videos: [
      { file: "visionhub-property-tour", ratio: "9:16", tags: ["Interiors", "Aerials", "Day-to-night transition"] },
      { file: "construction-reel-5", ratio: "9:16", tags: ["Before and after", "Crew B-roll", "CTA"] },
      { file: "construction-reel-4", ratio: "9:16", tags: ["On-site presenter", "Kinetic type", "Light-leak transition"] },
      { file: "construction-v0109", ratio: "9:16", tags: ["Site walkthrough", "Bold keywords", "Location B-roll"] },
      { file: "construction-v0111", ratio: "9:16", tags: ["Crew and site", "Safety callouts", "Stat graphics"] },
      { file: "construction-oct22-b", ratio: "9:16", tags: ["Contractor marketing", "Styled keywords", "CTA"] },
      { file: "construction-reel-3", ratio: "9:16", tags: ["Storefront presenter", "Word-by-word captions", "Social edit"] },
      { file: "construction-oct22-a", ratio: "9:16", tags: ["On-site pitch", "Clean captions", "Social edit"] }
    ]
  },
  {
    id: "events",
    title: "Events",
    blurb: "Weddings, performances, and live events cut to bring the day back to life.",
    videos: [
      { file: "gac-landscape", ratio: "16:9", tags: ["Live action", "Crowd moments", "Landscape recap"] },
      { file: "manders-wedding", ratio: "16:9", tags: ["Ceremony", "Couple portraits", "First dance"] },
      { file: "wedding-ceremony-film", ratio: "16:9", tags: ["Vows", "Guest reactions", "Ceremony coverage"] },
      { file: "live-performance-recap", ratio: "16:9", tags: ["Musicians", "Crowd", "Nighttime event"] },
      { file: "gac-vertical", ratio: "9:16", tags: ["Vertical highlight", "Dance moments", "Social cut"] }
    ]
  },
  {
    id: "product-ads",
    title: "Product Ads",
    blurb: "Product commercials with the lighting, detail, and pacing that make a brand feel premium.",
    videos: [
      { file: "capadosa-fragrance-campaign", ratio: "16:9", tags: ["Beauty campaign", "Product lineup", "Behind the scenes"] },
      { file: "dominant", ratio: "16:9", tags: ["Product detail", "Lighting", "Brand reveal"] },
      { file: "wild-and-berry", ratio: "16:9", tags: ["Fragrance", "Product styling", "Close-ups"] },
      { file: "capadosa-brand-film", ratio: "16:9", tags: ["Brand story", "Product range", "Retail presence"] }
    ]
  },
  {
    id: "vsl",
    title: "Video Sales Letters",
    blurb: "Direct-response VSLs with tested hooks, clear demos, and offers that drive action.",
    videos: [
      { file: "vsl-hook3-body", ratio: "3:4", tags: ["Urgency hook", "Product demo", "Offer card"] },
      { file: "vsl11-h04", ratio: "4:5", tags: ["Treatment comparison", "Anatomy graphics", "Offer card"] },
      { file: "vsl05-h02", ratio: "4:5", tags: ["Nighttime hook", "Cost callouts", "Research B-roll"] },
      { file: "vsl01-h04", ratio: "4:5", tags: ["Hand pain hook", "Product demo", "Countdown offer"] },
      { file: "vsl12-h04", ratio: "4:5", tags: ["Surgery story", "Testimonial", "Offer card"] }
    ]
  }
];
