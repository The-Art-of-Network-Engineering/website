'use client';

// Front-and-center audience proof on the homepage. Numbers come from the single source of
// truth (data/metrics.json), refreshed daily from YouTube + Buzzsprout (auto) plus hand-
// maintained social counts (manual). Numbers count up when the band scrolls into view: real
// momentum shown honestly, no fake per-second ticking.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import raw from '@/data/metrics.json';
import { SectionLabel } from '@/components/SectionLabel';
import { social } from '@/components/socialLinks';

// Reuse the Footer's own canonical URLs so a platform handle never has to be kept in sync
// in two places. Throws loudly if socialLinks.ts ever drops one of these labels.
function socialHref(label: string): string {
  const match = social.find((s) => s.label === label);
  if (!match) throw new Error(`StatsBand: no social link found for "${label}"`);
  return match.href;
}

type StatLink = { label: string; href: string };

type Tile = { label: string; value: number; caption?: string; links: StatLink[] };

// Reach: views, downloads, episodes. Non-overlapping (long-form excludes Shorts).
const REACH: Tile[] = [
  // Buzzsprout downloads are an aggregate across every podcast app (Apple, Spotify, etc.),
  // not one platform's number, so this points at our own episode list rather than
  // arbitrarily picking one app to credit.
  { label: 'Lifetime podcast downloads', value: raw.auto.lifetime_downloads, links: [{ label: 'Episodes', href: '/episodes' }] },
  // Long-form only: the channel viewCount INCLUDES Shorts, so subtract Shorts to avoid
  // double-counting them against the Short-form tile.
  {
    label: 'Long-form video views',
    value: raw.auto.youtube_views - raw.auto.youtube_shorts_views,
    links: [{ label: 'YouTube', href: socialHref('YouTube') }],
  },
  // Short-form spans both platforms: YouTube Shorts + TikTok (TikTok has no free API, so it's
  // hand-maintained in metrics.json). Both platforms get a link; crediting just one would
  // misrepresent a number that's genuinely the sum of two sources.
  {
    label: 'Short-form video views',
    value: raw.auto.youtube_shorts_views + raw.manual.tiktok_post_views_365d,
    links: [
      { label: 'YouTube', href: socialHref('YouTube') },
      { label: 'TikTok', href: socialHref('TikTok') },
    ],
  },
  { label: 'Episodes published', value: raw.auto.episodes, links: [{ label: 'Episodes', href: '/episodes' }] },
];

// Following: per-channel audience. YouTube is auto-pulled; the rest are hand-maintained.
const FOLLOWERS: Tile[] = [
  { label: 'YouTube subscribers', value: raw.auto.youtube_subscribers, links: [{ label: 'YouTube', href: socialHref('YouTube') }] },
  { label: 'TikTok followers', value: raw.manual.tiktok_followers, links: [{ label: 'TikTok', href: socialHref('TikTok') }] },
  { label: 'Instagram followers', value: raw.manual.instagram_followers, links: [{ label: 'Instagram', href: socialHref('Instagram') }] },
  { label: 'X followers', value: raw.manual.x_followers, links: [{ label: 'X', href: socialHref('X') }] },
  { label: 'LinkedIn followers', value: raw.manual.linkedin_followers, links: [{ label: 'LinkedIn', href: socialHref('LinkedIn') }] },
  { label: 'Discord members', value: raw.manual.discord_members, links: [{ label: 'Discord', href: socialHref('Discord') }] },
];

function StatTile({
  tile,
  p,
  fmt,
  numberClassName,
  labelHoverClassName,
  linkHoverClassName,
}: {
  tile: Tile;
  p: number;
  fmt: (n: number) => string;
  numberClassName: string;
  // Both passed as complete literal strings (e.g. "group-hover:text-accent-green") rather
  // than built with the color name interpolated in: Tailwind's scanner only generates CSS
  // for class names it can see written out in full in the source.
  labelHoverClassName: string;
  linkHoverClassName: string;
}) {
  const number = <div className={numberClassName}>{fmt(tile.value * p)}</div>;

  // A single destination: the whole tile (number + label) is one link, so a visitor can
  // click either and land on the right page. Internal paths use next/link and stay in the
  // same tab; external platforms open in a new one so the stats band isn't navigated away from.
  if (tile.links.length === 1) {
    const { href } = tile.links[0];
    const inner = (
      <>
        {number}
        <div className={`mt-2 text-sm text-text transition-colors ${labelHoverClassName}`}>{tile.label}</div>
      </>
    );
    return href.startsWith('/') ? (
      <Link href={href} className="block group">
        {inner}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block group">
        {inner}
      </a>
    );
  }

  // A number that's genuinely the sum of more than one platform can't honestly point at a
  // single destination, so the platforms are listed as their own small links underneath
  // instead of wrapping the whole tile.
  return (
    <div>
      {number}
      <div className="mt-2 text-sm text-text">{tile.label}</div>
      <div className="mt-1 text-xs text-text-muted">
        {tile.links.map((link, i) => (
          <span key={link.href}>
            {i > 0 && ' · '}
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={`transition-colors ${linkHoverClassName}`}>
              {link.label}
            </a>
          </span>
        ))}
      </div>
    </div>
  );
}

export function StatsBand() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0); // 0 -> 1 count-up progress

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const animate = () => {
      let start: number | null = null;
      const ms = 1400;
      const tick = (t: number) => {
        if (start === null) start = t;
        const prog = Math.min(1, (t - start) / ms);
        setP(1 - Math.pow(1 - prog, 3)); // ease-out cubic
        if (prog < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!el || typeof IntersectionObserver === 'undefined') {
      animate();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

  return (
    <section ref={ref} className="py-10 md:py-12 border-t border-border">
      <SectionLabel>The reach</SectionLabel>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-x-8 md:gap-x-12 gap-y-8">
        {REACH.map((tile) => (
          <StatTile
            key={tile.label}
            tile={tile}
            p={p}
            fmt={fmt}
            numberClassName="font-display text-3xl md:text-4xl lg:text-5xl text-accent-green tabular-nums leading-none"
            labelHoverClassName="group-hover:text-accent-green"
            linkHoverClassName="hover:text-accent-green"
          />
        ))}
      </div>

      <div className="mt-10">
        <SectionLabel>Following</SectionLabel>
      </div>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-x-8 md:gap-x-10 gap-y-8">
        {FOLLOWERS.map((tile) => (
          <StatTile
            key={tile.label}
            tile={tile}
            p={p}
            fmt={fmt}
            numberClassName="font-display text-2xl md:text-3xl lg:text-4xl text-accent-blue tabular-nums leading-none"
            labelHoverClassName="group-hover:text-accent-blue"
            linkHoverClassName="hover:text-accent-blue"
          />
        ))}
      </div>
    </section>
  );
}
