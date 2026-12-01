// Site content, ported from variables/informations.php.
// UI text is never stored here: translatable strings are message keys
// (`*Key`) resolved with next-intl at render time.

import type { Messages } from "next-intl";
import type { ImageSrc } from "./image-sizes";

export type MessageKey = keyof Messages;

export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type SocialNetwork = "facebook" | "twitter" | "instagram" | "linkedin";

export interface Course {
  titleKey: MessageKey;
  descriptionKey: MessageKey;
  /** Displayed as-is, e.g. "$45 - $170". */
  price: string;
  image: ImageSrc;
  priceImage: ImageSrc;
  instructor: { name: string; image: ImageSrc };
  href: string;
}

export interface FunFact {
  labelKey: MessageKey;
  value: number;
  /** Shown after the number: a literal ("%", "+") or a message key. */
  suffix: { text: string } | { key: MessageKey };
  icon: ImageSrc;
}

/**
 * A customer review, quoted in the language it was written in
 * (so not translated).
 */
export interface Testimonial {
  name: string;
  location: string;
  /** 1 to 5 stars. */
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  text: string;
  image: ImageSrc;
}

export interface SiteInfo {
  name: string;
  address: string;
  mapsUrl: string;
  email: string;
  phone: string;
  openingHours: { from: Weekday; to: Weekday; opens: string; closes: string };
  socialLinks: Record<SocialNetwork, string>;
  logo: ImageSrc;
  logoWhite: ImageSrc;
}

export const site: SiteInfo = {
  name: "Drivega",
  address: "72 Main Drive, Calibry, FL",
  mapsUrl: "https://www.google.com/maps/place/72+Main+Drive,+Calibry,+FL",
  email: "mail@test.com",
  phone: "0000000000",
  openingHours: { from: "monday", to: "friday", opens: "08:00", closes: "20:00" },
  socialLinks: {
    facebook: "#",
    twitter: "#",
    instagram: "#",
    linkedin: "#",
  },
  logo: "/images/logo.png",
  logoWhite: "/images/logo-2.png",
};

const defaultInstructor: Course["instructor"] = {
  name: "James Thomas",
  image: "/images/resource/author-1.jpg",
};

export const courses: Course[] = [
  {
    titleKey: "license_a_to_f",
    descriptionKey: "license_a_to_f_description",
    price: "$45 - $170",
    image: "/images/resource/image-3.jpg",
    priceImage: "/images/resource/image-6.jpg",
    instructor: defaultInstructor,
    href: "#",
  },
  {
    titleKey: "automatic_car_lessons",
    descriptionKey: "automatic_car_lessons_description",
    price: "$25 - $60",
    image: "/images/resource/image-4.jpg",
    priceImage: "/images/resource/image-6.jpg",
    instructor: defaultInstructor,
    href: "#",
  },
  {
    titleKey: "international_drivers",
    descriptionKey: "international_drivers_description",
    price: "$80 - $210",
    image: "/images/resource/image-5.jpg",
    priceImage: "/images/resource/image-6.jpg",
    instructor: defaultInstructor,
    href: "#",
  },
];

// Same order as partials/funfacts.php.
export const funFacts: FunFact[] = [
  {
    labelKey: "passing_rate",
    value: 97,
    suffix: { text: "%" },
    icon: "/images/icons/icon-9.png",
  },
  {
    labelKey: "instructors_experience",
    value: 10,
    suffix: { key: "years" },
    icon: "/images/icons/icon-11.png",
  },
  {
    labelKey: "happy_customers",
    value: 1000,
    suffix: { text: "+" },
    icon: "/images/icons/icon-10.png",
  },
];

// TODO: template placeholders — replace with real customer reviews.
const placeholderReview: Testimonial = {
  name: "John Doe",
  location: "California, USA",
  rating: 4,
  title: "Lorem ipsum dolor",
  text: "Dolor sitam consectetur sed adipisicing eiusmod tempor cididunt laboret dolors magn aliquat enim sed minim veniam eu nostrud lorem ipsum dolor.",
  image: "/images/resource/author-1.jpg",
};

export const testimonials: Testimonial[] = [
  placeholderReview,
  placeholderReview,
  placeholderReview,
];
