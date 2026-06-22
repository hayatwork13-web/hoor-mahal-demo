/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: 'makeup' | 'hair' | 'skin' | 'beauty';
  priceDescription: string;
  duration: string;
  description: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export const SALON_INFO = {
  name: "Hoor Mahal by Dil Luxury Beauty Saloon",
  tagline: "Bridal Studio & Luxury Professional Care",
  location: "Latifabad Unit 06 Bunglow # 6, near Musarrat Banquet next Ayesha Masjid, Latifabad Unit 6, Hyderabad, Sindh, Pakistan",
  phone: "+92 309 1152287",
  phoneRaw: "923091152287",
  whatsappUrl: "https://wa.me/923091152287",
  rating: 4.9,
  reviewsCount: "243+",
  timings: "11:00 AM - 09:00 PM (Everyday)"
};

export const SERVICES: Service[] = [
  {
    id: "bridal-makeup",
    name: "Royal Bridal Makeup & Styling",
    category: "makeup",
    priceDescription: "Premium HD/Airbrush packages",
    duration: "3 - 4 Hours",
    description: "Transform into a majestic queen on your special day. Includes signature HD makeup, jewelry setting, dupatta draping, and luxury hair styling with premium long-lasting international cosmetics.",
    image: "https://images.unsplash.com/photo-1620568026546-7786f272a39f?auto=format&fit=crop&q=80&w=800",
    features: ["Premium HD Makeup & Contour", "Luxury Lash Extensions", "Jewelry & Dupatta Setting", "International Branded Products (Mac, Huda, Estée Lauder)"]
  },
  {
    id: "party-makeup",
    name: "Glamorous Party Makeup",
    category: "makeup",
    priceDescription: "Customized event looks",
    duration: "1.5 Hours",
    description: "Whether it is a mehndi, valima, or special evening ceremony, look stunning with our custom contoured party makeup paired with flawless finish skin base and matching eye jewelry glow.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
    features: ["Flawless Matte or Dewy Base", "Custom Soft/Glam Eye Looks", "Lash Application", "Setting Sprays for All-Night Hold"]
  },
  {
    id: "hair-treatments",
    name: "Luxury Keratin & Hair Spa",
    category: "hair",
    priceDescription: "Price based on hair length",
    duration: "2 - 3 Hours",
    description: "Say goodbye to frizz. Rejuvenate your tresses with our premier Keratin, protein shots, and deep-conditioning organic hot oil spas that lock in hydration and radiant shine.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    features: ["Pure Keratin Infusion", "Split-Ends Healing Therapy", "Steam hydration scalp treatment", "Silk-smooth blow dry finish"]
  },
  {
    id: "hair-styling",
    name: "Signature Cuts & Luxury Styling",
    category: "hair",
    priceDescription: "Starting from styling cuts & buns",
    duration: "45 Mins - 1.5 Hours",
    description: "Elevate your look with sleek blow-dries, Hollywood curls, intricate bridal updos, messy braids, or a customized layered hair cut to frame your face perfectly.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800",
    features: ["Layered & Feather Cuts", "Hollywood Curls & Waves", "Traditional High Buns", "Sleek Volume Blow-dry"]
  },
  {
    id: "skincare-facials",
    name: "Advanced Hydrafacial & Whitening",
    category: "skin",
    priceDescription: "Exclusive dermatological care",
    duration: "1 - 1.5 Hours",
    description: "Unveil clear glass skin with our multi-step premium hydrafacials, standard herbal facials, customized anti-aging masks, and organic skin brightening fruit treatments.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800",
    features: ["Deep Pore Vacuum Extraction", "Hydrafacial Exfoliation & Serums", "Gold Glowing Peel-Off Mask", "Soothing Icy Herbal Therapy"]
  },
  {
    id: "beauty-wax-threading",
    name: "Luxury Manicure & Precision Grooming",
    category: "beauty",
    priceDescription: "Hygienic standard package",
    duration: "30 - 60 Mins",
    description: "Enjoy complete pampering with precision eyebrow cataloging and threading, professional botanical waxing (arms & legs), and organic gel manicures and therapeutic pedicures.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",
    features: ["Pain-Free Threading", "Soothing Charcoal Waxing", "Relaxing Spa Pedicure with Scrub", "O.P.I Premium Gel Polish"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Sana Malik",
    role: "Hoor Mahal Bride (December 2025)",
    rating: 5,
    comment: "I was super nervous about my bridal makeup, but Dil and her team did an absolutely marvelous job! Everyone at my wedding in Hyderabad loved my look. The base did not crease at all and lasted the entire night. 100% recommended for brides!",
    date: "Dec 18, 2025"
  },
  {
    id: "test-2",
    name: "Alizeh Shah",
    role: "Regular Customer (Latifabad)",
    rating: 5,
    comment: "Hoor Mahal is hands down the most hygienic and high-end salon in Latifabad. Their Hydrafacial is pure bliss, and the staffs behavior is incredibly polite and professional. True 5-star experience every single time.",
    date: "Jan 12, 2026"
  },
  {
    id: "test-3",
    name: "Komal Yusuf",
    role: "Party Makeup Client",
    rating: 5,
    comment: "Booked them for my sister's mehndi and valima. The eye makeup was so detailed and matched my outfit perfectly. Plus, they were really fast with the hairstyling. The WhatsApp booking process is extremely convenient!",
    date: "Feb 05, 2026"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Signature Royal Bride",
    category: "bridal",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-2",
    title: "Smokey Gold Eyes",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-3",
    title: "Golden Highlights & Waves",
    category: "hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-4",
    title: "Glitter Party Glamour",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-5",
    title: "Therapeutic Skin Glow",
    category: "skin",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-6",
    title: "Luxury Bridal Studio Setup",
    category: "salon",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800"
  }
];

export const FAQS = [
  {
    question: "Do you require pre-booking for customized bridal makeup sessions?",
    answer: "Yes, we strongly recommend booking your bridal slot at least 3-4 weeks in advance, especially during the wedding season, so we can schedule pre-bridal skincare routines and jewelry settings."
  },
  {
    question: "Which makeup brands are used in your signature services?",
    answer: "We use strictly high-end international professional brands such as Huda Beauty, MAC, Estée Lauder, Anastasia Beverly Hills, Kryolan, and NARS to ensure highly premium, camera-ready and long-lasting looks."
  },
  {
    question: "What is your exact location in Latifabad, Hyderabad?",
    answer: "We are located at Latifabad Unit 06, Bungalow # 6, right near the Musarrat Banquet next to Ayesha Masjid. There is secure parking and visual signage on arrival."
  },
  {
    question: "Can I customize my luxury party packages?",
    answer: "Absolutely! You can combine party makeup, specialized hair styling, skin prep, and nail styling at extremely customized values. Chat with us on WhatsApp for tailored bookings."
  }
];
