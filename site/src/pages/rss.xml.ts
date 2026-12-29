import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { SITE } from '../config';

const writeups = await getCollection('writeups');
const published = writeups.filter((w) => w.data.status === 'published');

const latest = published.length
  ? published[0].data.date
  : new Date();

export const GET: APIRoute = () => {
  const items = published
    .map(
      (w) => `
  <item>
    <title><![CDATA[${w.data.title}]]></title>
    <description><![CDATA[${w.data.title} on ${w.data.platform} (${w.data.difficulty})]]></description>
    <link>${SITE.site}writeups/${w.id}/</link>
    <guid isPermaLink="false">${SITE.site}writeups/${w.id}/</guid>
    <pubDate>${w.data.date.toUTCString()}</pubDate>
  </item>
`
    )
    .join('');

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${SITE.title}]]></title>
    <description><![CDATA[${SITE.description}]]></description>
    <link>${SITE.site}</link>
    <atom:link href="${SITE.site}rss.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${latest.toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
