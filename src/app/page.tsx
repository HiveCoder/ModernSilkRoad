"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BadgeDollarSign,
  Camera,
  ChevronLeft,
  ChevronRight,
  Gem,
  Gamepad2,
  Headphones,
  Laptop,
  Map,
  Package,
  Shirt,
  Sofa,
  Watch
} from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";

const quickCategories = [
  { label: "Imperial Tech", icon: <Laptop className="h-5 w-5" /> },
  { label: "Arena Gaming", icon: <Gamepad2 className="h-5 w-5" /> },
  { label: "Silk Audio", icon: <Headphones className="h-5 w-5" /> },
  { label: "Textile Wear", icon: <Shirt className="h-5 w-5" /> },
  { label: "Desert Relics", icon: <Gem className="h-5 w-5" /> },
  { label: "Court Furniture", icon: <Sofa className="h-5 w-5" /> },
  { label: "Timepieces", icon: <Watch className="h-5 w-5" /> },
  { label: "Caravan Optics", icon: <Camera className="h-5 w-5" /> }
];

const menuLinks = [
  "Bazaar Electronics",
  "Warrior Gaming Gear",
  "Persian Home & Living",
  "Silk Textiles",
  "Ancient Manuscripts",
  "Jewels & Accessories",
  "Merchant Office Setup",
  "Portrait & Optics"
];

const heroSlides = [
  {
    badge: "Caravan Festival",
    title: "From Rome to Xi'an,",
    subtitle: "Great Trades Begin Here.",
    description: "Exchange prized wares with trusted merchants under AI-guided fair-value diplomacy.",
    image: "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?auto=format&fit=crop&w=1500&q=80"
  },
  {
    badge: "Royal Artisan Drop",
    title: "Cameras, Audio,",
    subtitle: "and Master Tools.",
    description: "Find high-demand creator bundles in the grand bazaar and barter like a seasoned envoy.",
    image: "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?auto=format&fit=crop&w=1500&q=80"
  },
  {
    badge: "Scholar's Pavilion",
    title: "Build Your Imperial",
    subtitle: "Workstation Hall.",
    description: "Trade monitors, keyboards, and study essentials with ranked compatibility routes.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1500&q=80"
  }
];

const flashDeals = [
  {
    title: "Scholar's Dual Screen Set",
    tag: "Bazaar Value -18%",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Mirrorless Caravan Kit",
    tag: "Royal Exchange",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Bronze Keyboard Set",
    tag: "Swift Match",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Imperial Headphones",
    tag: "Guild Favorite",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80"
  }
];

const collections = [
  {
    title: "Merchant Creator Essentials",
    text: "Cameras, lights, and artisan editing tools",
    image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Royal Study Hall",
    text: "Monitors, chairs, desks, and strategic setups",
    image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Collector's Caravan",
    text: "Rare volumes and storied vintage treasures",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80"
  }
];

export default function LandingPage() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [dealCountdownSeconds, setDealCountdownSeconds] = useState(6 * 60 * 60);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlideIndex((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const countdown = window.setInterval(() => {
      setDealCountdownSeconds((current) => (current <= 1 ? 6 * 60 * 60 : current - 1));
    }, 1000);

    return () => window.clearInterval(countdown);
  }, []);

  const activeSlide = heroSlides[activeSlideIndex];

  const countdownLabel = useMemo(() => {
    const hours = Math.floor(dealCountdownSeconds / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((dealCountdownSeconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const seconds = Math.floor(dealCountdownSeconds % 60)
      .toString()
      .padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  }, [dealCountdownSeconds]);

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <Reveal>
        <section className="overflow-hidden rounded-3xl border border-[#c79b68] bg-[#fff7e9] shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d8b48f] bg-[#f4e3c8] px-4 py-2 text-xs font-semibold text-[#7a4a21] sm:px-6">
            <p>The Grand Silk Route welcomes all merchants and envoys</p>
            <div className="flex items-center gap-4">
              <Link href="/onboarding" className="hover:text-[#4f2d14]">
                Enter the guild
              </Link>
              <Link href="/dashboard" className="hover:text-[#4f2d14]">
                Merchant hall
              </Link>
            </div>
          </div>

          <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[240px_minmax(0,1fr)_260px]">
            <aside className="self-start rounded-2xl border border-[#d8b48f] bg-[#fffdf7] p-3 lg:sticky lg:top-24 lg:h-fit">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#8a5a2e]">Bazaar Districts</p>
              <div className="space-y-1.5">
                {menuLinks.map((item) => (
                  <Link
                    key={item}
                    href="/marketplace"
                    className="block rounded-lg px-2 py-2 text-sm font-medium text-[#6f431f] transition hover:bg-[#f3e2c4] hover:text-[#4f2d14]"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </aside>

            <div className="silk-pattern relative overflow-hidden rounded-2xl">
              <Image
                src={activeSlide.image}
                alt="Featured marketplace banner"
                fill
                priority
                className="object-cover opacity-52 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4f2d14]/80 via-[#6f3b1a]/55 to-[#8a4e21]/25" />

              <div className="relative z-10 max-w-lg px-5 py-7 sm:px-7 sm:py-10">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f4cf8a]">{activeSlide.badge}</p>
                <h1 className="mt-2 text-3xl font-black leading-tight text-[#fff2d7] drop-shadow sm:text-5xl">
                  {activeSlide.title}
                  <br />
                  {activeSlide.subtitle}
                </h1>
                <p className="mt-3 text-sm text-[#f6e7ca] sm:text-base">{activeSlide.description}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/marketplace">
                    <Button className="h-10 rounded-lg bg-[#f4cf8a] px-4 text-sm font-bold text-[#4f2d14] hover:bg-[#f0bf63]">
                      Enter bazaar
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/listings/new">
                    <Button variant="secondary" className="h-10 rounded-lg border border-[#f7dca9]/50 bg-[#5a3218]/45 px-4 text-sm font-bold text-[#fff3db] hover:bg-[#5a3218]/65">
                      List your wares
                    </Button>
                  </Link>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  {heroSlides.map((_, index) => (
                    <button
                      key={`dot-${index}`}
                      type="button"
                      aria-label={`Go to slide ${index + 1}`}
                      className={`h-2.5 rounded-full transition ${
                        index === activeSlideIndex ? "w-7 bg-[#f4cf8a]" : "w-2.5 bg-[#f4cf8a]/50 hover:bg-[#f4cf8a]/90"
                      }`}
                      onClick={() => setActiveSlideIndex(index)}
                    />
                  ))}
                </div>
              </div>

              <div className="absolute inset-y-0 right-4 z-10 hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  aria-label="Previous slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f7dca9]/50 bg-[#4f2d14]/45 text-[#ffe7bd] backdrop-blur hover:bg-[#4f2d14]/70"
                  onClick={() =>
                    setActiveSlideIndex((current) => (current - 1 + heroSlides.length) % heroSlides.length)
                  }
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f7dca9]/50 bg-[#4f2d14]/45 text-[#ffe7bd] backdrop-blur hover:bg-[#4f2d14]/70"
                  onClick={() => setActiveSlideIndex((current) => (current + 1) % heroSlides.length)}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <aside className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <article className="rounded-2xl border border-[#d8b48f] bg-gradient-to-br from-[#f9ebd2] to-[#f3d9b4] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8a5a2e]">Guild Insignia</p>
                <h2 className="mt-2 text-lg font-black text-[#4f2d14]">Earn +30% more eyes</h2>
                <p className="mt-1 text-xs text-[#714928]">Complete verification and receive trusted caravan seals.</p>
                <Link href="/onboarding" className="mt-3 inline-block text-sm font-semibold text-[#8a491b] hover:text-[#6f3b1a]">
                  Join guild
                </Link>
              </article>

              <article className="rounded-2xl border border-[#d8b48f] bg-gradient-to-br from-[#f6e8c7] to-[#e8c79a] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8a5a2e]">Diplomatic Matching</p>
                <h2 className="mt-2 text-lg font-black text-[#4f2d14]">AI charts 100+ routes</h2>
                <p className="mt-1 text-xs text-[#714928]">Find your strongest barter alliance in moments.</p>
                <Link href="/trade" className="mt-3 inline-block text-sm font-semibold text-[#8a491b] hover:text-[#6f3b1a]">
                  Consult oracle
                </Link>
              </article>
            </aside>
          </div>
        </section>
      </Reveal>

      <section className="rounded-3xl border border-[#d8b48f] bg-[#fffdf7] p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {quickCategories.map((entry) => (
            <Link
              key={entry.label}
              href="/marketplace"
              className="group flex flex-col items-center gap-2 rounded-2xl border border-[#e8d3b6] bg-[#f9f0de] px-2 py-3 text-center transition hover:-translate-y-0.5 hover:border-[#d8b48f] hover:bg-[#fff9ee]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff8eb] text-[#7a4a21] shadow-sm transition group-hover:bg-[#6f3b1a] group-hover:text-[#ffe8c2]">
                {entry.icon}
              </span>
              <span className="text-xs font-semibold text-[#6b4220]">{entry.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-[#d8b48f] bg-[#fffdf7] p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black tracking-tight text-[#4f2d14]">Imperial Flash Deals</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#9a3f25]">Sandglass closes in {countdownLabel}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-lg border border-[#d8b48f] bg-[#f8eacb] px-3 py-1.5 text-xs font-bold tracking-wide text-[#7a4a21] sm:block">
              {countdownLabel}
            </div>
            <Link href="/marketplace" className="text-sm font-semibold text-[#8a491b] hover:text-[#6f3b1a]">
              Enter caravan
            </Link>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {flashDeals.map((deal, index) => (
            <Link key={deal.title} href="/marketplace" className="group overflow-hidden rounded-2xl border border-[#d8b48f] bg-[#fff9ef]">
              <div className="relative h-40 overflow-hidden">
                <Image src={deal.image} alt={deal.title} fill className="object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="p-3">
                <p className="text-sm font-bold text-[#4f2d14]">{deal.title}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#9a3f25]">{deal.tag}</p>
                <p className="mt-1 text-xs text-[#7a5536]">Stall #{index + 12}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-[#d8b48f] bg-[#fffdf7] p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-black tracking-tight text-[#4f2d14]">Curated Caravans</h2>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8a5a2e]">
            <Map className="h-4 w-4" />
            Routes mapped by trend signals
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link key={collection.title} href="/marketplace" className="group overflow-hidden rounded-2xl border border-[#d8b48f] bg-[#f8ecd5]">
              <div className="relative h-40">
                <Image src={collection.image} alt={collection.title} fill className="object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="space-y-1 p-4">
                <p className="text-lg font-bold text-[#4f2d14]">{collection.title}</p>
                <p className="text-sm text-[#6f4a2f]">{collection.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="silk-pattern rounded-3xl border border-[#b57d46] p-6 text-[#fff4df] shadow-soft sm:p-8">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-black tracking-tight">Ready to open your Silk Road stall?</h2>
            <p className="mt-2 max-w-2xl text-sm text-[#f4e0bf]">
              Unfurl your finest goods, set your barter value, and let the caravan routes bring worthy offers.
            </p>
          </div>
          <Link href="/listings/new">
            <Button className="h-11 rounded-xl bg-[#f4cf8a] px-5 font-bold text-[#4f2d14] hover:bg-[#efbf63]">Create Listing</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}