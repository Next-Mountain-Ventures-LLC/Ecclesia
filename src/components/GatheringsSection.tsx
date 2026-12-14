import React from "react";

// Each gathering card shows a real map of the part of Tulsa it meets in.
// The maps are centered on the general area only, never on a host's home.
const MAPS_EMBED_KEY = "AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8";

type Gathering = {
  name: string;
  area: string;
  description: string;
  center: string; // "lat,lng" for the map's center
  zoom: number;
  tint: string; // background shown behind the map and as the offset card
};

const gatherings: Gathering[] = [
  {
    name: "Midtown Gathering",
    area: "Midtown Tulsa",
    description:
      "Our original gathering located in the heart of Midtown Tulsa. We share a meal together, study Scripture, pray, and build deep connections.",
    center: "36.1335,-95.9620",
    zoom: 13,
    tint: "bg-primary-200",
  },
  {
    name: "Southwest Gathering",
    area: "Southwest Tulsa",
    description:
      "Our Southwest Tulsa gathering is a family-focused community that emphasizes fellowship and practical applications of faith.",
    center: "36.0950,-96.0150",
    zoom: 12,
    tint: "bg-secondary-200",
  },
  {
    name: "South Tulsa Gathering",
    area: "South Tulsa",
    description:
      "Our newest gathering, meeting in South Tulsa. Like all of our gatherings, we share a meal together, study Scripture, and pray.",
    center: "36.0350,-95.9250",
    zoom: 12,
    tint: "bg-primary-200",
  },
  {
    name: "Youth Gathering",
    area: "locations around Tulsa",
    description:
      "Our youth-focused gathering creates space for teens and young adults to connect, ask questions, and grow in their faith together.",
    center: "36.1300,-95.9700",
    zoom: 11,
    tint: "bg-accent-200",
  },
];

function GatheringMap({ gathering }: { gathering: Gathering }) {
  const src = `https://www.google.com/maps/embed/v1/view?key=${MAPS_EMBED_KEY}&center=${gathering.center}&zoom=${gathering.zoom}&maptype=roadmap`;

  return (
    <div className={`relative h-48 overflow-hidden ${gathering.tint}`}>
      <iframe
        src={src}
        title={`Map of ${gathering.area}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0 pointer-events-none"
        style={{ filter: "grayscale(0.6) sepia(0.25) contrast(0.95)" }}
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black shadow-lg">
          <img src="/logo_no_bg_nw_82885400.png" alt="" className="w-14 h-auto invert" />
        </div>
      </div>
      <span className="sr-only">{`${gathering.name} meets in ${gathering.area}`}</span>
    </div>
  );
}

export default function GatheringsSection() {
  return (
    <div className="w-full py-16 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-medium text-primary-800 mb-4">
            Our Gatherings
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We currently have four gatherings in different parts of Tulsa. Each gathering
            is a unique expression of our shared vision to create authentic community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {gatherings.map((gathering) => (
            <div key={gathering.name} className="relative group gathering-card">
              <div className="rounded-xl overflow-hidden bg-white shadow-md h-full transition-all duration-300 group-hover:shadow-xl">
                <GatheringMap gathering={gathering} />
                <div className="p-6">
                  <h3 className="text-xl font-display font-medium text-primary-800 mb-2">
                    {gathering.name}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">{gathering.description}</p>
                </div>
              </div>
              <div
                className={`absolute -z-10 inset-0 translate-x-2 translate-y-2 ${gathering.tint} rounded-xl transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3`}
              ></div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Join a Gathering
          </a>
        </div>
      </div>
    </div>
  );
}
