/*
  ============================================================
  PORTFOLIO CONTENT — edit this file to change your work section
  ============================================================
  - Categories show on the page in the order listed here.
  - Each project is one card. "tags" are the small words on the card.
  - "ratio" sets the video shape: "9:16" (vertical), "16:9" (horizontal),
    "4:5" or "3:4" (VSL / feed). Keep it matching the real video.
  - "videos" lists the cuts. If there is more than one, small tabs
    appear on the card so visitors can switch versions.
  - "file" is the name of the video inside the /videos folder.
    The poster (preview image) uses the same name inside /posters.
*/
window.PORTFOLIO = [
  {
    id: "short-form",
    title: "Short-Form",
    blurb: "Vertical edits built to stop the scroll and hold attention to the last second.",
    projects: [
      {
        title: "iClosed",
        tags: ["Software demo", "Talking head", "Captions"],
        ratio: "9:16",
        videos: [
          { label: "Street Intro", file: "iclosed-street" },
          { label: "Software Intro", file: "iclosed-software" }
        ]
      },
      {
        title: "Thinks Media",
        tags: ["Animated graphics", "Creator education", "Typography"],
        ratio: "9:16",
        videos: [{ file: "thinks-media" }]
      },
      {
        title: "All in One",
        tags: ["Data graphics", "Kinetic type", "Social edit"],
        ratio: "9:16",
        videos: [{ file: "all-in-one" }]
      },
      {
        title: "Lead Generation Reel",
        tags: ["On-location presenter", "Motion graphics", "CTA"],
        ratio: "9:16",
        videos: [{ file: "lead-generation" }]
      },
      {
        title: "Creator Rewards",
        tags: ["Talking head", "Data overlays", "Captions"],
        ratio: "9:16",
        videos: [{ file: "creator-rewards" }]
      }
    ]
  },
  {
    id: "long-form",
    title: "Long-Form",
    blurb: "Structured YouTube and explainer edits that keep viewers watching past the first minute.",
    projects: [
      {
        title: "Motion Creators",
        tags: ["Talking head", "Motion graphics", "Community walkthrough"],
        ratio: "16:9",
        videos: [{ file: "motion-creators" }]
      },
      {
        title: "Monk AI",
        tags: ["Presenter-led explainer", "Chapter graphics"],
        ratio: "16:9",
        videos: [{ file: "monk-ai" }]
      },
      {
        title: "Creator Growth",
        tags: ["Talking head", "Client examples", "On-screen metrics"],
        ratio: "16:9",
        videos: [{ file: "creator-growth" }]
      }
    ]
  },
  {
    id: "construction-real-estate",
    title: "Construction / Real Estate Ads",
    blurb: "Property tours and contractor ads that make a space, a crew, and a result easy to picture.",
    projects: [
      {
        title: "VisionHub Property Tour",
        tags: ["Interiors", "Aerials", "Day-to-night transition"],
        ratio: "9:16",
        videos: [{ file: "visionhub-property-tour" }]
      },
      {
        title: "Construction Reel Series",
        tags: ["On-site presenters", "Project progress", "Social edits"],
        ratio: "9:16",
        videos: [
          { label: "Clifton Reel 3", file: "construction-reel-3" },
          { label: "Clifton Reel 4", file: "construction-reel-4" },
          { label: "Clifton Reel 5", file: "construction-reel-5" },
          { label: "Site Walkthrough", file: "construction-v0109" },
          { label: "Crew & Site", file: "construction-v0111" },
          { label: "On-Site Pitch", file: "construction-oct22-a" },
          { label: "Contractor Marketing", file: "construction-oct22-b" }
        ]
      }
    ]
  },
  {
    id: "events",
    title: "Events",
    blurb: "Weddings, performances, and live events cut to bring the day back to life.",
    projects: [
      {
        title: "GAC Dance Recap",
        tags: ["Live action", "Crowd moments", "Landscape and portrait"],
        ratio: "16:9",
        videos: [
          { label: "Landscape Recap", file: "gac-landscape" },
          { label: "Vertical Highlight", file: "gac-vertical", ratio: "9:16" }
        ]
      },
      {
        title: "Manders Wedding",
        tags: ["Ceremony", "Couple portraits", "First dance"],
        ratio: "16:9",
        videos: [{ file: "manders-wedding" }]
      },
      {
        title: "Wedding Ceremony Film",
        tags: ["Vows", "Guest reactions", "Ceremony coverage"],
        ratio: "16:9",
        videos: [{ file: "wedding-ceremony-film" }]
      },
      {
        title: "Live Performance Recap",
        tags: ["Musicians", "Crowd", "Nighttime event"],
        ratio: "16:9",
        videos: [{ file: "live-performance-recap" }]
      }
    ]
  },
  {
    id: "product-ads",
    title: "Product Ads",
    blurb: "Product commercials with the lighting, detail, and pacing that make a brand feel premium.",
    projects: [
      {
        title: "Dominant by Capadosa",
        tags: ["Product detail", "Lighting", "Brand reveal"],
        ratio: "16:9",
        videos: [{ file: "dominant" }]
      },
      {
        title: "Wild & Berry Yummy",
        tags: ["Fragrance", "Product styling", "Close-ups"],
        ratio: "16:9",
        videos: [{ file: "wild-and-berry" }]
      },
      {
        title: "Capadosa Fragrance Campaign",
        tags: ["Beauty campaign", "Product lineup", "Behind the scenes"],
        ratio: "16:9",
        videos: [{ file: "capadosa-fragrance-campaign" }]
      },
      {
        title: "Capadosa Brand Film",
        tags: ["Brand story", "Product range", "Retail presence"],
        ratio: "16:9",
        videos: [{ file: "capadosa-brand-film" }]
      }
    ]
  },
  {
    id: "vsl",
    title: "Video Sales Letters",
    blurb: "Direct-response VSLs with tested hooks, clear demos, and offers that drive action.",
    projects: [
      {
        title: "Reflow Hand Massager",
        tags: ["Hook variations", "Product demos", "Offer cards"],
        ratio: "4:5",
        videos: [
          { label: "Urgency Hook", file: "vsl-hook3-body", ratio: "3:4" },
          { label: "Treatment Comparison", file: "vsl11-h04" },
          { label: "Nighttime Hook", file: "vsl05-h02" },
          { label: "Hand Pain Hook", file: "vsl01-h04" },
          { label: "Surgery Story", file: "vsl12-h04" }
        ]
      }
    ]
  }
];
