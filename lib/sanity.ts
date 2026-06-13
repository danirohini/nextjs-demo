import type { Testimonial } from './sanity.type';

export const sanityConfig = {
  projectId: 'l0yqm071',
  dataset: 'development',
  apiVersion: '2024-10-07',
};

const sanityBaseUrl = `https://${sanityConfig.projectId}.api.sanity.io/v${sanityConfig.apiVersion}/data/query/${sanityConfig.dataset}`;

export interface SanityQueryResponse<T> {
  result: T;
}

export async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<SanityQueryResponse<T>> {
  const encodedQuery = encodeURIComponent(query);
  const url = `${sanityBaseUrl}?query=${encodedQuery}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    next: { revalidate: 60 } 
  });

  if (!response.ok) {
    const bodyText = await response.text();
    throw new Error(`Sanity request failed: ${response.status} ${response.statusText} - ${bodyText}`);
  }

  return response.json();
}

export async function getTestimonial(): Promise<Testimonial[]> {
  const query = `*[_type == "testimonial"]{_id, _type, _createdAt, _updatedAt, _rev, name, designation, department, company, testimonialText, rating, featured, publishedAt, image}`;

  try {
    const data = await fetchSanity<Testimonial[]>(query);
    return data.result ?? [];
  } catch (error) {
    console.error('Failed to fetch testimonials from Sanity:', error);
    return [];
  }
}

export type CarouselSlide = {
  caption?: string;
  image?: {
    asset?: {
      _id?: string;
      url?: string;
    };
  };
};

export async function getCarousel(): Promise<CarouselSlide[]> {
  const query = `*[_type == "carousel"]{_id, _type, title, slides[]{caption, image{asset->{_id, url}}}}`;

  try {
    const data = await fetchSanity<any>(query);
    // Return slides from the first carousel document found
    const items = data.result ?? [];
    if (Array.isArray(items) && items.length > 0) {
      return items[0].slides ?? [];
    }
    return [];
  } catch (error) {
    console.error('Failed to fetch carousel from Sanity:', error);
    return [];
  }
}
