export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  description: string;
  iconName: 'stethoscope' | 'shield' | 'thermometer' | 'activity' | 'heartPulse' | 'clipboard';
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
}

export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  rating?: number;
  date?: string;
}

export const hospitalConfig = {
  name: 'Bhagat Hospital',
  brandMark: 'BHAGATHOSPITAL',
  model: 'Single-doctor hospital',
  city: 'Bhuj, Gujarat',
  tagline: 'Personalised Healthcare. Attentive Medical Guidance.',
  heroHeadlineTop: 'Direct physician care',
  heroHeadlineBottom: 'in Bhuj.',
  heroSubheadline:
    'Single-doctor general medical care in Bhuj, Gujarat, led by Consultant Physician Dr. Ramesh Bhagat.',
  emergencyDisclaimer:
    'This website provides general hospital information and appointment request options only. For urgent medical emergencies, please contact local emergency services or call the hospital directly.',

  contact: {
    phoneDisplay: '+91 70692 32432',
    phoneHref: 'tel:+917069232432',
    whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '917069232432',
    appointmentApiUrl: (import.meta.env.VITE_APPOINTMENT_API_URL as string | undefined) || '',
    email: (import.meta.env.VITE_HOSPITAL_EMAIL as string | undefined) || '',
    emailPlaceholder: '[Verified Hospital Email Pending]',
    addressLine1: '1st Floor, Ashirwad Plaza, Near Reliance Mall',
    addressLine2: 'Mundra - Bhuj Rd, Aksha Nagar, Bhuj, Gujarat 370001',
    timings: '[Confirmed Consultation Days & Timings Pending]',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ashirwad+Plaza+Mundra+Bhuj+Rd+Bhuj+Gujarat+370001',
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

  services: [
    {
      id: 'general-consultation',
      code: 'CS-01',
      name: 'General Physician Consultation',
      description:
        'Direct, unhurried one-on-one medical evaluation and clear guidance for everyday health concerns.',
      iconName: 'stethoscope',
    },
    {
      id: 'preventive-healthcare',
      code: 'CS-02',
      name: 'Preventive Healthcare',
      description:
        'Routine health check guidance, risk awareness, and practical lifestyle advice for long-term well-being.',
      iconName: 'shield',
    },
    {
      id: 'fever-infection',
      code: 'CS-03',
      name: 'Fever & Infection Management',
      description:
        'Timely clinical evaluation and evidence-based outpatient care for acute fevers and seasonal illnesses.',
      iconName: 'thermometer',
    },
    {
      id: 'diabetes-management',
      code: 'CS-04',
      name: 'Diabetes Management',
      description:
        'Structured blood sugar monitoring guidance, medication review, and steady metabolic follow-up.',
      iconName: 'activity',
    },
    {
      id: 'blood-pressure',
      code: 'CS-05',
      name: 'Blood Pressure Management',
      description:
        'Careful blood pressure evaluation and ongoing review to support safe, consistent control.',
      iconName: 'heartPulse',
    },
    {
      id: 'chronic-followup',
      code: 'CS-06',
      name: 'Chronic Condition Follow-up',
      description:
        'Continuity of care with one Consultant Physician for ongoing medical conditions and recovery tracking.',
      iconName: 'clipboard',
    },
  ] as ServiceItem[],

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
  ] as JourneyStep[],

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
    },
  ] as FacilityItem[],

  // Populate only with authentic, authorised patient reviews supplied with consent.
  testimonials: [] as TestimonialItem[],

  developerCredit: {
    prefix: 'Designed & Developed by',
    name: 'Dipesh Patel',
    url: 'https://dipesh-patel.vercel.app/',
  },
};
