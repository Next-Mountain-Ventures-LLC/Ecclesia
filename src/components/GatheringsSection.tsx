import React from "react";

// Each gathering card shows a static image of a real map (OpenStreetMap data) of the
// part of Tulsa it meets in, toned to match the site. Areas only, never a host's home.

type Gathering = {
  name: string;
  area: string;
  description: string;
  map: string; // map image in /public/maps
  tint: string; // background shown behind the map and as the offset card
};

const gatherings: Gathering[] = [
  {
    name: "Midtown Gathering",
    area: "Midtown Tulsa",
    description:
      "Our original gathering located in the heart of Midtown Tulsa. We share a meal together, study Scripture, pray, and build deep connections.",
    map: "/maps/midtown-tulsa-map.webp",
    tint: "bg-primary-200",
  },
  {
    name: "Southwest Gathering",
    area: "Southwest Tulsa",
    description:
      "Our Southwest Tulsa gathering is a family-focused community that emphasizes fellowship and practical applications of faith.",
    map: "/maps/southwest-tulsa-map.webp",
    tint: "bg-secondary-200",
  },
  {
    name: "South Tulsa Gathering",
    area: "South Tulsa",
    description:
      "Our newest gathering, meeting in South Tulsa. Like all of our gatherings, we share a meal together, study Scripture, and pray.",
    map: "/maps/south-tulsa-map.webp",
    tint: "bg-primary-200",
  },
  {
    name: "Youth Gathering",
    area: "locations around Tulsa",
    description:
      "Our youth-focused gathering creates space for teens and young adults to connect, ask questions, and grow in their faith together.",
    map: "/maps/youth-tulsa-map.webp",
    tint: "bg-accent-200",
  },
];

function GatheringMap({ gathering }: { gathering: Gathering }) {
  return (
    <div className={`relative h-48 overflow-hidden ${gathering.tint}`}>
      <img
        src={gathering.map}
        alt={`Map of ${gathering.area}`}
        width={1200}
        height={400}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black shadow-lg transition-transform duration-300 group-hover:scale-110">
          <img src="/logo_no_bg_nw_82885400.png" alt="" className="w-14 h-auto invert" />
        </div>
      </div>
      <span className="absolute bottom-1 right-2 text-[9px] leading-none text-primary-800/50 pointer-events-none">
        © OpenStreetMap contributors
      </span>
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
