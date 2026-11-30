// Single source of truth for project metadata.
// Used by the project pages and the RSS feed (src/pages/rss.xml.js).
// `slug` must match the filename in src/pages/projects/.
export const projects = [
  {
    slug: 'homelab',
    title: 'Personal Homelab',
    description: 'The self-hosted services running in my personal homelab.',
    pubDate: new Date('2026-01-24'),
  },
  {
    slug: 'monitor',
    title: 'GoUp',
    description:
      'GoUp is a server monitor for HTTP services allowing for customizable uptime status and error triggers.',
    pubDate: new Date('2026-03-11'),
  },
  {
    slug: 'ha',
    title: 'Home Assistant WebRTC Ring Component Hotfix',
    description:
      "Fixing a WebRTC offer signaling failure in Ring's streaming API that broke live streams for Firefox users.",
    pubDate: new Date('2026-05-12'),
  },
  {
    slug: 'model',
    title: 'YOLO Model Fine Tuning',
    description:
      'Fine tuning a YOLO model for my Frigate instance to better detect my dog at odd angles.',
    pubDate: new Date('2026-08-10'),
  },
];

export const getProject = (slug) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
};
