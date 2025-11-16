import { z } from "zod";
import { Property, PropertyCategory, LOCALITIES } from "../data/properties";
import { filterProperties } from "../utils/property-analytics";

const requestSchema = z.object({
  message: z.string().min(2),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      }),
    )
    .optional(),
});

function detectNumbersInString(message: string): number[] {
  const matches = message.match(/\d+(?:\.\d+)?/g);
  if (!matches) return [];
  return matches.map((value) => Number.parseFloat(value));
}

function extractFilters(message: string) {
  const lower = message.toLowerCase();

  const categories: PropertyCategory[] = [];
  if (lower.includes("residential") || lower.includes("apartment") || lower.includes("villa")) {
    categories.push("Residential");
  }
  if (lower.includes("commercial") || lower.includes("office") || lower.includes("retail") || lower.includes("shop")) {
    categories.push("Commercial");
  }
  if (lower.includes("farm") || lower.includes("agri") || lower.includes("agriculture")) {
    categories.push("Agricultural");
  }

  const localities = LOCALITIES.filter((locality) =>
    lower.includes(locality.toLowerCase()),
  );

  const numbers = detectNumbersInString(lower);
  const minPrice = numbers.length ? Math.min(...numbers) : undefined;
  const maxPrice = numbers.length ? Math.max(...numbers) : undefined;

  const features: string[] = [];
  if (lower.includes("solar")) features.push("solar");
  if (lower.includes("ev")) features.push("ev");
  if (lower.includes("smart")) features.push("smart");
  if (lower.includes("cowork") || lower.includes("co-work")) features.push("co");
  if (lower.includes("organic")) features.push("organic");

  return {
    categories,
    localities,
    minPrice,
    maxPrice,
    features,
  };
}

function formatProperty(property: Property) {
  return [
    `• ${property.title} (${property.subType}) - ₹${property.priceLakh}L, ${property.areaSqYd} sq.yd in ${property.locality}`,
    `  Highlights: ${property.highlights.slice(0, 2).join("; ")}`,
    `  Contact: ${property.contact.name} (${property.contact.phone})`,
  ].join("\n");
}

export function handleGuruRequest(payload: unknown) {
  const parseResult = requestSchema.safeParse(payload);
  if (!parseResult.success) {
    return {
      status: 400,
      message: "Invalid request payload.",
    };
  }

  const { message, history = [] } = parseResult.data;
  const filters = extractFilters(message);

  const recommendations = filterProperties({
    categories: filters.categories,
    localities: filters.localities,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    features: filters.features,
    query: message,
    minArea: undefined,
    maxArea: undefined,
    sortBy: "rating",
  }).slice(0, 3);

  const hasRecommendations = recommendations.length > 0;

  const greeting = history.length === 0 ? "Namaste! I'm the Bhiwani Property Guru." : "Here's what I can suggest further.";

  const response = hasRecommendations
    ? `${greeting}\n\n${recommendations.map(formatProperty).join("\n")}\n\nWould you like deeper due diligence, financing options, or comparative insights?`
    : `${greeting}\n\nI couldn't find an exact match. Try specifying a locality (Sector 23, Hansi Road, Jui) or budget in lakhs so I can shortlist precise options.`;

  return {
    status: 200,
    message: response,
  };
}
