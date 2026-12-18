"use client";

import BounceCards from "@/components/BounceCards";
import CardNav from "@/components/CardNav";
import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";
import {
  Delete02Icon,
  Home01Icon,
  Mail01Icon,
  MusicNote03Icon,
  Settings01Icon,
} from "@hugeicons/core-free-icons";
import Dock from "@/components/Dock";

const glyph = (icon: IconSvgElement) => (
  <HugeiconsIcon icon={icon} size="1em" strokeWidth={1.8} />
);

const items = [
  {
    label: "About",
    description: "The people and the story behind the studio.",
    links: [
      { label: "Company", href: "/company" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    label: "Projects",
    description: "Selected work from the last few years.",
    links: [
      { label: "Featured", href: "/featured" },
      { label: "Case studies", href: "/case-studies" },
    ],
  },
  {
    label: "Contact",
    description: "Say hello, we read everything.",
    links: [
      { label: "Email", href: "mailto:hello@example.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

const images = [
  "https://images.unsplash.com/photo-1724152312974-d4d48b8b36fd?w=480&h=480&fit=crop",
  "https://images.unsplash.com/photo-1762846818262-33c197852fa8?w=480&h=480&fit=crop",
  "https://images.unsplash.com/photo-1721407964262-f9864b562453?w=480&h=480&fit=crop",
  "https://images.unsplash.com/photo-1776394254711-4a0d7345269a?w=480&h=480&fit=crop",
  "https://images.unsplash.com/photo-1763440519433-5467759054fc?w=480&h=480&fit=crop",
];

const dockItems = [
  {
    icon: glyph(Home01Icon),
    label: "Home",
    active: true,
    onClick: () => console.log("Home"),
    menu: [
      { label: "New Window", onClick: () => console.log("New Window") },
      { separator: true },
      {
        label: "Options",
        items: [
          { label: "Open at Login", checked: true },
          { label: "Show in Finder" },
        ],
      },
      { separator: true },
      { label: "Quit", onClick: () => console.log("Quit") },
    ],
  },
  {
    icon: glyph(Mail01Icon),
    label: "Mail",
    badge: 3,
    onClick: () => console.log("Mail"),
  },
  {
    icon: glyph(MusicNote03Icon),
    label: "Music",
    active: true,
    onClick: () => console.log("Music"),
  },
  {
    icon: glyph(Settings01Icon),
    label: "Settings",
    onClick: () => console.log("Settings"),
  },
  { separator: true },
  {
    icon: glyph(Delete02Icon),
    label: "Trash",
    onClick: () => console.log("Trash"),
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <CardNav
        className="mt-6"
        logo={"/logo.svg"}
        logoAlt="Company"
        items={items}
        cta={{ label: "Get started", href: "/signup" }}
        cardEffect="rise"
        openOn="click"
        surface="glass"
        stagger={0.12}
        bounce={0.2}
        menuLabel
        speed={1}
        cardHeight={176}
        maxWidth={800}
        intro
        theme="light"
      />
      <div className="mt-6">
        <BounceCards
          images={images}
          containerWidth={500}
          containerHeight={320}
          cardSize={200}
          spread={85}
          rotation={10}
          arc={0}
          pushDistance={160}
          hoverScale={1.06}
          bounciness={0.6}
          animationDelay={0.5}
          animationStagger={0.06}
          borderWidth={5}
          borderColor="#ffffff"
          radius={25}
          shadow
          enableHover
        />
      </div>

      <div style={{ position: "relative", height: 400 }}>
        <Dock
          items={dockItems}
          baseItemSize={180}
          magnification={250}
          panelHeight={68}
          accentColor="#0a84ff"
          badgeColor="#ff453a"
          position="bottom"
          distance={500}
          gap={30}
          roundness={0.5}
          bounce
          autoHide={false}
          tiles
          showLabels
          showIndicators
          showBadges
          theme="light"
        />
      </div>
    </main>
  );
}
