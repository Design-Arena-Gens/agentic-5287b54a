'use client';

import { useMemo, useState } from "react";
import clsx from "clsx";
import {
  PROPERTIES,
  PROPERTY_FEATURES,
  PropertyCategory,
  LOCALITIES,
} from "@/lib/data/properties";
import { filterProperties, type PropertyFilters } from "@/lib/utils/property-analytics";
import { PropertyCard } from "./PropertyCard";
import { PropertyMap } from "./PropertyMap";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

const createDefaultFilters = (): PropertyFilters => ({
  categories: [],
  localities: [],
  minPrice: undefined,
  maxPrice: undefined,
  minArea: undefined,
  maxArea: undefined,
  features: [],
  query: "",
  sortBy: "rating",
});

export function PropertyExplorer() {
  const [filters, setFilters] = useState<PropertyFilters>(() => createDefaultFilters());
  const [showMap, setShowMap] = useState(true);

  const results = useMemo(() => filterProperties(filters), [filters]);

  const activeCount = results.length;

  const handleCategoryToggle = (category: PropertyCategory) => {
    setFilters((prev) => {
      const categories = prev.categories.includes(category)
        ? prev.categories.filter((item) => item !== category)
        : [...prev.categories, category];
      return { ...prev, categories };
    });
  };

  const handleLocalityToggle = (locality: string) => {
    setFilters((prev) => {
      const localities = prev.localities.includes(locality)
        ? prev.localities.filter((item) => item !== locality)
        : [...prev.localities, locality];
      return { ...prev, localities };
    });
  };

  const handleFeatureToggle = (feature: string) => {
    setFilters((prev) => {
      const features = prev.features.includes(feature)
        ? prev.features.filter((item) => item !== feature)
        : [...prev.features, feature];
      return { ...prev, features };
    });
  };

  const categoryChips: { label: string; value: PropertyCategory }[] = [
    { label: "Residential", value: "Residential" },
    { label: "Commercial", value: "Commercial" },
    { label: "Agricultural", value: "Agricultural" },
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-[0_25px_45px_-25px_rgba(45,88,50,0.35)] backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/70">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-100 pb-4 dark:border-emerald-900/50">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-500">
              Curated Intelligence
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
              Explore verified Bhiwani inventory
            </h2>
          </div>
          <button
            onClick={() => setShowMap((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 px-4 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-800/80 dark:text-emerald-300 dark:hover:bg-emerald-900/40"
            type="button"
          >
            <AdjustmentsHorizontalIcon className="h-5 w-5" />
            {showMap ? "Focus on Listings" : "View Live Map"}
          </button>
        </header>
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
          <div className="space-y-6 rounded-2xl border border-zinc-200/70 bg-gradient-to-b from-white via-white/95 to-emerald-50/60 p-5 dark:border-zinc-800/70 dark:from-zinc-900 dark:via-zinc-900/80 dark:to-emerald-950/30">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                Keyword
              </label>
              <input
                type="text"
                placeholder="Search by developer, feature, or tag"
                value={filters.query ?? ""}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, query: event.target.value }))
                }
                className="mt-2 w-full rounded-xl border border-zinc-200/80 bg-white px-4 py-2.5 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300/40 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:focus:border-emerald-400"
              />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                Property Class
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {categoryChips.map((chip) => (
                  <button
                    key={chip.value}
                    onClick={() => handleCategoryToggle(chip.value)}
                    type="button"
                    className={clsx(
                      "rounded-full border px-4 py-2 text-sm font-medium transition",
                      filters.categories.includes(chip.value)
                        ? "border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/40"
                        : "border-zinc-200 bg-white text-zinc-600 hover:border-emerald-200 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-emerald-700",
                    )}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                  Budget (₹ Lakhs)
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice ?? ""}
                    onChange={(event) =>
                      setFilters((prev) => ({
                        ...prev,
                        minPrice: event.target.value
                          ? Number(event.target.value)
                          : undefined,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice ?? ""}
                    onChange={(event) =>
                      setFilters((prev) => ({
                        ...prev,
                        maxPrice: event.target.value
                          ? Number(event.target.value)
                          : undefined,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                  Plot Area (Sq. Yards)
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minArea ?? ""}
                    onChange={(event) =>
                      setFilters((prev) => ({
                        ...prev,
                        minArea: event.target.value
                          ? Number(event.target.value)
                          : undefined,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxArea ?? ""}
                    onChange={(event) =>
                      setFilters((prev) => ({
                        ...prev,
                        maxArea: event.target.value
                          ? Number(event.target.value)
                          : undefined,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                Locality Focus
              </span>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {LOCALITIES.map((locality) => (
                  <button
                    key={locality}
                    onClick={() => handleLocalityToggle(locality)}
                    type="button"
                    className={clsx(
                      "rounded-xl border px-3 py-2 text-sm font-medium transition",
                      filters.localities.includes(locality)
                        ? "border-emerald-500 bg-emerald-500 text-white shadow-sm shadow-emerald-500/40"
                        : "border-zinc-200 bg-white text-zinc-600 hover:border-emerald-200 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-emerald-700",
                    )}
                  >
                    {locality}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                Signature Features
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROPERTY_FEATURES.map((feature) => (
                  <button
                    key={feature}
                    onClick={() => handleFeatureToggle(feature)}
                    type="button"
                    className={clsx(
                      "rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-widest transition",
                      filters.features.includes(feature)
                        ? "border-emerald-600 bg-emerald-600 text-white shadow shadow-emerald-500/30"
                        : "border-zinc-200 bg-white text-zinc-500 hover:border-emerald-200 hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-emerald-700",
                    )}
                  >
                    {feature}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                Sort Listings
              </label>
              <select
                value={filters.sortBy ?? "rating"}
                onChange={(event) =>
                  setFilters((prev) => ({
                    ...prev,
                    sortBy: event.target.value as PropertyFilters["sortBy"],
                  }))
                }
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200/40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              >
                <option value="rating">Top Rated</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
                <option value="area">Largest Area</option>
              </select>
            </div>

            <div className="flex justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium uppercase tracking-[0.3em] text-emerald-600 dark:border-emerald-900/40 dark:bg-emerald-950/40 dark:text-emerald-300">
              <span>{activeCount} Matches</span>
              <button
                type="button"
                className="text-[10px] uppercase tracking-[0.4em] text-emerald-500 hover:text-emerald-700"
                onClick={() => setFilters(createDefaultFilters())}
              >
                Reset
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {showMap && (
              <PropertyMap
                properties={results.length ? results : PROPERTIES.slice(0, 6)}
              />
            )}
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {results.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
            {!results.length && (
              <div className="rounded-3xl border border-dashed border-emerald-300 bg-emerald-50/60 p-12 text-center text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                No curated matches yet. Refine your filters or ask the Property
                Guru for a bespoke curation.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
