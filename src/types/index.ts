export interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  imageUrl: string;
  tags: string[];
  budget: "Low Budget" | "Medium Budget" | "High Budget";
  trending?: boolean;
  featured?: boolean;
  region?: string;
}
