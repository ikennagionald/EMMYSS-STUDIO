export interface ServiceDetail {
  title: string;
  items: string[];
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  details: ServiceDetail[];
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Portraits" | "Weddings" | "Events" | "Branding" | "Commercial" | "Videography";
  imageUrl: string;
  description: string;
  aspectRatio: "aspect-square" | "aspect-[3/4]" | "aspect-[4/3]" | "aspect-[16/9]";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatarUrl: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  message: string;
}
