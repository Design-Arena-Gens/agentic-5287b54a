'use client';

import type { Property } from "@/lib/data/properties";
import { MapPinIcon, SparklesIcon, StarIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_35px_60px_-35px_rgba(24,39,75,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={
            property.images[0] ??
            "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1200"
          }
          alt={property.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
          sizes="(min-width: 1024px) 33vw, 100vw"
          priority={false}
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-900 shadow-sm dark:bg-zinc-950/80 dark:text-zinc-100">
          {property.category}
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white">
          <StarIcon className="h-4 w-4 text-amber-400" />
          {property.rating.toFixed(1)}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 lg:px-7 lg:py-6">
        <header className="flex flex-col gap-1">
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            {property.title}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {property.subType}
          </p>
        </header>
        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {property.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {property.highlights.slice(0, 3).map((highlight) => (
            <span
              key={highlight}
              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
            >
              <SparklesIcon className="h-4 w-4" />
              {highlight}
            </span>
          ))}
        </div>
        <div className="mt-auto grid grid-cols-2 gap-y-3 text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-50">
          <div>
            <p className="text-xs uppercase text-zinc-500 dark:text-zinc-400">
              Price (All-In, ₹)
            </p>
            <p className="text-lg font-semibold">
              {property.priceLakh}L
              <span className="ml-1 text-xs text-zinc-500 dark:text-zinc-400">
                ({property.pricePerSqYd}K / sq.yd)
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs uppercase text-zinc-500 dark:text-zinc-400">
              Plot Size
            </p>
            <p className="text-lg font-semibold">{property.areaSqYd} sq.yd</p>
          </div>
          <div className="col-span-2 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <MapPinIcon className="h-5 w-5 text-emerald-400" />
            <span>{property.address}</span>
          </div>
        </div>
        <footer className="flex flex-col gap-2 rounded-2xl border border-zinc-100 bg-zinc-50 p-4 text-xs text-zinc-500 shadow-inner dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
          <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-300">
            <span>{property.contact.name}</span>
            <span>{property.contact.phone}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {property.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-900/80 px-3 py-1 text-[10px] uppercase tracking-widest text-zinc-100 dark:bg-zinc-100/20 dark:text-zinc-100"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="text-right text-[11px] uppercase tracking-widest text-zinc-400">
            Updated {property.lastVerified}
          </span>
        </footer>
      </div>
    </article>
  );
}
