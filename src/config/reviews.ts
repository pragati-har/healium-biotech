export interface ReviewConfig {
  id: string;
  rating: number;
  country: "USA" | "UK" | "Australia" | "New Zealand" | "Japan" | "Thailand" | "Vietnam" | "South Korea";
  relativeDate: string;
  text: string;
  isDemo: boolean;
  published: boolean;
}

export const reviews: readonly ReviewConfig[] = [] as const;
