export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  text: string;
  event?: string;
}

/**
 * Real client testimonials.
 * Add verified quotes here when available — the Testimonials section renders automatically
 * when this array is non-empty and stays hidden while empty.
 */
export const testimonialsData: TestimonialItem[] = [];
