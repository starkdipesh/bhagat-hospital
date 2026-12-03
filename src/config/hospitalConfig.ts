export type ServiceIconName =
  | 'stethoscope'
  | 'shield'
  | 'thermometer'
  | 'activity'
  | 'heartPulse'
  | 'clipboard';

export type HighlightIconName = 'userCheck' | 'stethoscope' | 'mapPin' | 'shieldCheck';

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  description: string;
  iconName: ServiceIconName;
  isActive?: boolean;
}

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface FacilityItem {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  imageSrc: string;
  alt: string;
  isPublished?: boolean;
}

export interface TestimonialItem {
  id?: string;
  name: string;
  role: string;
  text: string;
  rating?: number;
  date?: string;
  consentVerified?: boolean;
  isPublished?: boolean;
}

export interface HeroHighlightItem {
  iconName: HighlightIconName;
  title: string;
  sub: string;
}

export interface AnnouncementBannerConfig {
  enabled: boolean;
  text: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface AboutSectionConfig {
  eyebrow: string;
  heading: string;
  headingAccent: string;
  description: string;
  pillars: string[];
  ctaLabel: string;
  environmentEyebrow: string;
  environmentTitle: string;
  environmentDescription: string;
  environmentImageSrc: string;
  environmentImageAlt: string;
}

export interface SectionHeadersConfig {
  servicesEyebrow: string;
  servicesHeading: string;
  servicesHeadingAccent: string;
  servicesSubheading: string;
  doctorsEyebrow: string;
  doctorsHeading: string;
  doctorsHeadingAccent: string;
  journeyEyebrow: string;
  journeyHeading: string;
  journeyHeadingAccent: string;
  facilitiesEyebrow: string;
  facilitiesHeading: string;
  facilitiesHeadingAccent: string;
  testimonialsEyebrow: string;
  testimonialsHeading: string;
  testimonialsHeadingAccent: string;
  locationEyebrow: string;
  locationHeading: string;
  locationHeadingAccent: string;
}

export interface CtaSectionConfig {
  eyebrow: string;
  heading: string;
  headingAccent: string;
  description: string;
  buttonLabel: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  visible: boolean;
}

export interface NavbarConfig {
  items: NavLinkItem[];
  showPhoneButton: boolean;
  showBookButton: boolean;
  bookButtonLabel: string;
}

export interface SeoConfig {
  siteUrl: string;
  homeTitle: string;
  homeDescription: string;
  ogImageSrc: string;
}

export interface HospitalConfig {
  name: string;
  brandMark: string;
  model: string;
  city: string;
  tagline: string;
  logoSrc: string;
  logoAlt: string;
  heroHeadlineTop: string;
  heroHeadlineBottom: string;
  heroSubheadline: string;
  heroBackdropSrc: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryCtaLabel: string;
  heroHighlights: HeroHighlightItem[];
  announcementBanner: AnnouncementBannerConfig;
  emergencyDisclaimer: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    appointmentApiUrl: string;
    email: string;
    emailPlaceholder: string;
    addressLine1: string;
    addressLine2: string;
    timings: string;
    mapsUrl: string;
    mapEmbedUrl?: string;
  };
  doctor: {
    name: string;
    designation: string;
    code: string;
    qualifications: string;
    experience: string;
    registration: string;
    imageSrc: string;
    imageAlt: string;
    bio: string;
    clinicalServices: string[];
  };
  about: AboutSectionConfig;
  navbar: NavbarConfig;
  footerQuickLinks: NavLinkItem[];
  sectionHeaders: SectionHeadersConfig;
  cta: CtaSectionConfig;
  seo: SeoConfig;
  services: ServiceItem[];
  patientJourney: JourneyStep[];
  facilities: FacilityItem[];
  testimonials: TestimonialItem[];
  sectionLayout: SectionLayoutItem[];
  developerCredit: {
    prefix: string;
    name: string;
    url: string;
  };
}

export type SectionKey =
  | 'hero'
  | 'about'
  | 'services'
  | 'doctors'
  | 'journey'
  | 'facilities'
  | 'testimonials'
  | 'location'
  | 'cta'
  | 'footer';

export interface SectionLayoutItem {
  id: SectionKey;
  label: string;
  visible: boolean;
}

export const defaultSectionLayout: SectionLayoutItem[] = [
  { id: 'hero', label: 'Hero Banner', visible: true },
  { id: 'about', label: 'About Clinic', visible: true },
  { id: 'services', label: 'Consultation Services', visible: true },
  { id: 'doctors', label: 'Doctor Profile', visible: true },
  { id: 'journey', label: 'Patient Journey', visible: true },
  { id: 'facilities', label: 'Facilities Gallery', visible: true },
  { id: 'testimonials', label: 'Patient Testimonials', visible: true },
  { id: 'location', label: 'Location & Map', visible: true },
  { id: 'cta', label: 'Book Appointment CTA', visible: true },
  { id: 'footer', label: 'Footer', visible: true },
];

export const mergeSectionLayout = (incoming?: SectionLayoutItem[]): SectionLayoutItem[] => {
  if (!Array.isArray(incoming) || incoming.length === 0) {
    return defaultSectionLayout;
  }
  const validIds = new Set(defaultSectionLayout.map((item) => item.id));
  const seen = new Set<string>();
  const merged: SectionLayoutItem[] = [];

  for (const item of incoming) {
    if (!item || !validIds.has(item.id) || seen.has(item.id)) continue;
    seen.add(item.id);
    const fallback = defaultSectionLayout.find((d) => d.id === item.id)!;
    merged.push({
      id: item.id,
      label: item.label || fallback.label,
      visible: item.visible !== false,
    });
  }

  for (const fallback of defaultSectionLayout) {
    if (!seen.has(fallback.id)) {
      merged.push(fallback);
    }
  }

  return merged;
};

export const hospitalConfig: HospitalConfig = {
  name: 'Bhagat Hospital',
  brandMark: 'BHAGATHOSPITAL',
  model: 'Single-doctor hospital',
  city: 'Bhuj, Gujarat',
  tagline: 'Personalised Healthcare. Attentive Medical Guidance.',
  logoSrc: '/images/logo.png',
  logoAlt: 'Bhagat Hospital logo',
  heroHeadlineTop: 'Direct physician care',
  heroHeadlineBottom: 'in Bhuj.',
  heroSubheadline:
    'Single-doctor general medical care in Bhuj, Gujarat, led by Consultant Physician Dr. Ramesh Bhagat.',
  heroBackdropSrc: '/images/hero-stethoscope.jpg',
  heroPrimaryCtaLabel: 'Book appointment',
  heroSecondaryCtaLabel: 'Explore services',
  heroHighlights: [
    { iconName: 'userCheck', title: 'Single-doctor', sub: 'Dedicated practice' },
    { iconName: 'stethoscope', title: 'Consultant', sub: 'Physician care' },
    { iconName: 'mapPin', title: 'Bhuj', sub: 'Gujarat, India' },
    { iconName: 'shieldCheck', title: 'Direct', sub: 'Patient attention' },
  ],
  announcementBanner: {
    enabled: false,
    text: '',
    ctaLabel: '',
    ctaHref: '',
  },
  emergencyDisclaimer:
    'This website provides general hospital information and appointment request options only. For urgent medical emergencies, please contact local emergency services or call the hospital directly.',

  contact: {
    phoneDisplay: '+91 70692 32432',
    phoneHref: 'tel:+917069232432',
    whatsappNumber:
      ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_WHATSAPP_NUMBER) ||
      '917069232432',
    appointmentApiUrl:
      ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_APPOINTMENT_API_URL) ||
      '',
    email:
      ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_HOSPITAL_EMAIL) || '',
    emailPlaceholder: '[Verified Hospital Email Pending]',
    addressLine1: '1st Floor, Ashirwad Plaza, Near Reliance Mall',
    addressLine2: 'Mundra - Bhuj Rd, Aksha Nagar, Bhuj, Gujarat 370001',
    timings: '[Confirmed Consultation Days & Timings Pending]',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ashirwad+Plaza+Mundra+Bhuj+Rd+Bhuj+Gujarat+370001',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4620.879393720145!2d69.66264071174977!3d23.237546278936406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39511f1c70d42913%3A0xa4d1f058c606424b!2sBhagat%20Hospital!5e1!3m2!1sen!2sin!4v1796301436245!5m2!1sen!2sin',
  },

  doctor: {
    name: 'Dr. Ramesh Bhagat',
    designation: 'Consultant Physician',
    code: 'MD-01',
    qualifications: '[Verified Qualifications Pending]',
    experience: '[Verified Years of Experience Pending]',
    registration: '[Verified Medical Registration Pending]',
    imageSrc: '', // Supply path e.g. '/images/dr-ramesh-bhagat.webp'
    imageAlt: 'Placeholder for Dr. Ramesh Bhagat, Consultant Physician at Bhagat Hospital',
    bio: 'Dr. Ramesh Bhagat leads Bhagat Hospital in Bhuj, Gujarat as Consultant Physician, offering direct one-on-one consultations, thoughtful clinical assessment, and clear follow-up guidance for everyday and ongoing health concerns.',
    clinicalServices: [
      'General Physician Consultation',
      'Fever & Common Illness Care',
      'Preventive Health Guidance',
      'Chronic Condition Follow-up',
    ],
  },

  about: {
    eyebrow: 'About Bhagat Hospital',
    heading: 'Personal attention.',
    headingAccent: 'Trusted guidance.',
    description:
      'Bhagat Hospital is a single-doctor hospital in Bhuj, Gujarat, led by Dr. Ramesh Bhagat (Consultant Physician). Every visit focuses on listening carefully, explaining clearly, and providing dependable medical guidance.',
    pillars: [
      'Direct consultation with one Consultant Physician',
      'Unhurried, patient-centered medical communication',
      'Careful clinical assessment and clear guidance',
      'Structured follow-up for ongoing well-being',
    ],
    ctaLabel: 'Meet your physician',
    environmentEyebrow: 'Consultation environment',
    environmentTitle: 'Ashirwad Plaza, Bhuj',
    environmentDescription:
      'Quiet consultation space designed for unhurried one-on-one medical discussions and patient privacy.',
    environmentImageSrc: '',
    environmentImageAlt: 'Bhagat Hospital consultation environment',
  },

  navbar: {
    items: [
      { id: 'hero', label: 'Home', visible: true },
      { id: 'about', label: 'About', visible: true },
      { id: 'services', label: 'Services', visible: true },
      { id: 'doctors', label: 'Doctor', visible: true },
      { id: 'journey', label: 'Journey', visible: true },
      { id: 'facilities', label: 'Facilities', visible: true },
      { id: 'footer', label: 'Contact', visible: true },
    ],
    showPhoneButton: true,
    showBookButton: true,
    bookButtonLabel: 'Book consultation',
  },

  footerQuickLinks: [
    { id: 'hero', label: 'Home', visible: true },
    { id: 'about', label: 'About', visible: true },
    { id: 'services', label: 'Services', visible: true },
    { id: 'doctors', label: 'Doctor', visible: true },
    { id: 'journey', label: 'Patient Journey', visible: true },
    { id: 'facilities', label: 'Facilities', visible: true },
  ],

  sectionHeaders: {
    servicesEyebrow: 'Medical services',
    servicesHeading: 'Focused care by your',
    servicesHeadingAccent: 'Consultant Physician.',
    servicesSubheading:
      'Consultations and ongoing medical guidance provided by Dr. Ramesh Bhagat at Bhagat Hospital.',
    doctorsEyebrow: 'Meet your physician',
    doctorsHeading: 'Single-doctor',
    doctorsHeadingAccent: 'continuity.',
    journeyEyebrow: 'Patient healthcare journey',
    journeyHeading: 'Clear steps from',
    journeyHeadingAccent: 'visit to follow-up.',
    facilitiesEyebrow: 'Hospital facilities',
    facilitiesHeading: 'Designed for',
    facilitiesHeadingAccent: 'calm, attentive care.',
    testimonialsEyebrow: 'Patient feedback',
    testimonialsHeading: 'Verified patient',
    testimonialsHeadingAccent: 'experiences.',
    locationEyebrow: 'Visit the clinic',
    locationHeading: 'Find us in',
    locationHeadingAccent: 'Bhuj.',
  },

  cta: {
    eyebrow: 'Your health · Personal attention',
    heading: 'Schedule your',
    headingAccent: 'consultation.',
    description:
      'Request an appointment with Dr. Ramesh Bhagat (Consultant Physician) at Bhagat Hospital, Bhuj, Gujarat.',
    buttonLabel: 'Book appointment',
  },

  seo: {
    siteUrl: 'https://bhagathospital.vercel.app',
    homeTitle: 'Bhagat Hospital | Dr. Ramesh Bhagat, Consultant Physician | Bhuj',
    homeDescription:
      'Bhagat Hospital in Bhuj, Gujarat — a single-doctor hospital lead by Consultant Physician Dr. Ramesh Bhagat, offering personalised consultations and attentive medical care.',
    ogImageSrc: '/images/hero-stethoscope.jpg',
  },

  services: [
    {
      id: 'general-consultation',
      code: 'CS-01',
      name: 'General Physician Consultation',
      description:
        'Direct, unhurried one-on-one medical evaluation and clear guidance for everyday health concerns.',
      iconName: 'stethoscope',
      isActive: true,
    },
    {
      id: 'preventive-healthcare',
      code: 'CS-02',
      name: 'Preventive Healthcare',
      description:
        'Routine health check guidance, risk awareness, and practical lifestyle advice for long-term well-being.',
      iconName: 'shield',
      isActive: true,
    },
    {
      id: 'fever-infection',
      code: 'CS-03',
      name: 'Fever & Infection Management',
      description:
        'Timely clinical evaluation and evidence-based outpatient care for acute fevers and seasonal illnesses.',
      iconName: 'thermometer',
      isActive: true,
    },
    {
      id: 'diabetes-management',
      code: 'CS-04',
      name: 'Diabetes Management',
      description:
        'Structured blood sugar monitoring guidance, medication review, and steady metabolic follow-up.',
      iconName: 'activity',
      isActive: true,
    },
    {
      id: 'blood-pressure',
      code: 'CS-05',
      name: 'Blood Pressure Management',
      description:
        'Careful blood pressure evaluation and ongoing review to support safe, consistent control.',
      iconName: 'heartPulse',
      isActive: true,
    },
    {
      id: 'chronic-followup',
      code: 'CS-06',
      name: 'Chronic Condition Follow-up',
      description:
        'Continuity of care with one Consultant Physician for ongoing medical conditions and recovery tracking.',
      iconName: 'clipboard',
      isActive: true,
    },
  ],

  patientJourney: [
    {
      step: '01',
      title: 'Request appointment',
      description:
        'Reach out by phone, WhatsApp, or the appointment request modal to share your preferred consultation date.',
    },
    {
      step: '02',
      title: 'Consult the physician',
      description:
        'Meet directly with Dr. Ramesh Bhagat for an attentive, personal conversation about your symptoms and concerns.',
    },
    {
      step: '03',
      title: 'Medical assessment',
      description:
        'Undergo a careful clinical evaluation with clear, plain-language explanation of findings and next steps.',
    },
    {
      step: '04',
      title: 'Follow-up guidance',
      description:
        'Receive structured treatment advice and ongoing follow-up support focused on steady recovery.',
    },
  ],

  facilities: [
    {
      id: 'exterior',
      code: 'BH-01',
      name: 'Hospital Exterior & Entrance',
      category: 'Arrival',
      description:
        'Gallery slot prepared for a verified photograph of the Bhagat Hospital entrance at Ashirwad Plaza, Bhuj.',
      imageSrc: '',
      alt: 'Placeholder for Bhagat Hospital exterior and entrance photograph',
      isPublished: true,
    },
    {
      id: 'consultation',
      code: 'BH-02',
      name: 'Consultation Room',
      category: 'Clinical Space',
      description:
        'Gallery slot prepared for a verified photograph of the Consultant Physician consultation room.',
      imageSrc: '',
      alt: 'Placeholder for Bhagat Hospital consultation room photograph',
      isPublished: true,
    },
    {
      id: 'waiting',
      code: 'BH-03',
      name: 'Patient Waiting Area',
      category: 'Patient Comfort',
      description:
        'Gallery slot prepared for a verified photograph of the patient waiting area.',
      imageSrc: '',
      alt: 'Placeholder for Bhagat Hospital patient waiting area photograph',
      isPublished: true,
    },
    {
      id: 'examination',
      code: 'BH-04',
      name: 'Examination Area',
      category: 'Assessment',
      description:
        'Gallery slot prepared for a verified photograph of the clinical examination space.',
      imageSrc: '',
      alt: 'Placeholder for Bhagat Hospital examination area photograph',
      isPublished: true,
    },
  ],

  // Populate only with authentic, authorised patient reviews supplied with consent.
  testimonials: [],

  sectionLayout: defaultSectionLayout,

  developerCredit: {
    prefix: 'Designed & Developed by',
    name: 'Dipesh Patel',
    url: 'https://dipesh-patel.vercel.app/',
  },
};
