
export interface QuoteItem {
  name: string;
  scope: string;
  price: number;
}

export interface BrandingQuote {
  project_name: string;
  duration: string; // Added to match reference image (e.g., "3.5개월")
  concept_copy: string;
  items: QuoteItem[];
  total_amount: number;
  terms: string;
  directors_note: string;
  created_at: string; // Added for the date field
}

export enum ClientType {
  B2B = 'Type A: Corporate (B2B/Premium)',
  B1C = 'Type B: Personal (B1C/Lite)'
}

export interface QuoteRequest {
  clientType: ClientType;
  isUrgent: boolean;
  requirements: string;
}
