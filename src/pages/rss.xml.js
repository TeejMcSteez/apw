import rss from '@astrojs/rss';
import { projects } from '../data/projects.js';

export function GET(context) {
  return rss({
    // `<title>` field in output xml
    title: 'TeejMcSteez.tech',
    // `<description>` field in output xml
    description: 'Projects posted on my website',
    // Pull in your project "site" from the endpoint context
    // https://docs.astro.build/en/reference/api-reference/#site
    site: context.site,
    // Array of `<item>`s in output xml, newest first
    items: [...projects]
      .sort((a, b) => b.pubDate - a.pubDate)
      .map((project) => ({
        title: project.title,
        description: project.description,
        pubDate: project.pubDate,
        // Trailing slash matches `trailingSlash: 'always'` in astro.config
        link: `/projects/${project.slug}/`,
      })),
    // (optional) inject custom xml
    customData: `<language>en-us</language>`,
  });
}
