import Fuse from "fuse.js";
import {
  PROPERTIES,
  Property,
  PropertyCategory,
  LOCALITIES,
} from "../data/properties";

export interface PropertyFilters {
  categories: PropertyCategory[];
  localities: string[];
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  features: string[];
  query?: string;
  sortBy?: "priceAsc" | "priceDesc" | "rating" | "area";
}

const fuse = new Fuse(PROPERTIES, {
  threshold: 0.35,
  includeScore: true,
  keys: [
    "title",
    "subType",
    "locality",
    "description",
    "highlights",
    "amenities",
    "tags",
  ],
});

export function filterProperties({
  categories,
  localities,
  minPrice,
  maxPrice,
  minArea,
  maxArea,
  features,
  query,
  sortBy = "rating",
}: PropertyFilters): Property[] {
  let baseList = PROPERTIES.slice();

  if (query && query.trim().length > 2) {
    const matches = fuse.search(query.trim());
    baseList = matches.map((result) => result.item);
  }

  if (categories.length) {
    baseList = baseList.filter((property) =>
      categories.includes(property.category),
    );
  }

  if (localities.length) {
    baseList = baseList.filter((property) =>
      localities.includes(property.locality),
    );
  }

  if (typeof minPrice === "number") {
    baseList = baseList.filter((property) => property.priceLakh >= minPrice);
  }

  if (typeof maxPrice === "number") {
    baseList = baseList.filter((property) => property.priceLakh <= maxPrice);
  }

  if (typeof minArea === "number") {
    baseList = baseList.filter((property) => property.areaSqYd >= minArea);
  }

  if (typeof maxArea === "number") {
    baseList = baseList.filter((property) => property.areaSqYd <= maxArea);
  }

  if (features.length) {
    baseList = baseList.filter((property) =>
      features.every((feature) =>
        [...property.highlights, ...property.amenities, ...property.tags].some(
          (value) => value.toLowerCase().includes(feature.toLowerCase()),
        ),
      ),
    );
  }

  switch (sortBy) {
    case "priceAsc": {
      baseList.sort((a, b) => a.priceLakh - b.priceLakh);
      break;
    }
    case "priceDesc": {
      baseList.sort((a, b) => b.priceLakh - a.priceLakh);
      break;
    }
    case "area": {
      baseList.sort((a, b) => b.areaSqYd - a.areaSqYd);
      break;
    }
    default: {
      baseList.sort((a, b) => b.rating - a.rating);
      break;
    }
  }

  return baseList;
}

export function computeMedianPrice(category?: PropertyCategory): number {
  const sorted = PROPERTIES.filter((property) =>
    category ? property.category === category : true,
  )
    .map((property) => property.priceLakh)
    .sort((a, b) => a - b);

  if (!sorted.length) return 0;

  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return Math.round((sorted[mid - 1] + sorted[mid]) / 2);
  }

  return sorted[mid];
}

export function topLocalities(limit = 5) {
  return LOCALITIES.map((name) => ({
    name,
    listings: PROPERTIES.filter(
      (property) => property.locality === name,
    ).length,
    avgPrice: computeAveragePrice(
      PROPERTIES.filter((property) => property.locality === name),
    ),
  }))
    .filter((entry) => entry.listings > 0)
    .sort((a, b) => b.listings - a.listings)
    .slice(0, limit);
}

export function computeAveragePrice(list: Property[] = PROPERTIES): number {
  if (!list.length) return 0;
  const total = list.reduce((sum, property) => sum + property.priceLakh, 0);
  return Math.round((total / list.length) * 100) / 100;
}

export function categoryBreakdown() {
  return PROPERTIES.reduce<Record<PropertyCategory, number>>(
    (acc, property) => {
      acc[property.category] += 1;
      return acc;
    },
    {
      Residential: 0,
      Commercial: 0,
      Agricultural: 0,
    },
  );
}

export function spotlightProperties() {
  return PROPERTIES.filter((property) => property.rating >= 4.7).slice(0, 3);
}
