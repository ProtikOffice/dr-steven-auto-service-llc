export interface BusinessHoursDay {
  day: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, ... 6 = Saturday
  openTime: string;
  closeTime: string;
  openHour: number; // 24h format decimal, e.g., 8.5 for 8:30 AM
  closeHour: number; // 24h format decimal, e.g., 18.0 for 6:00 PM
  isClosed: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
  badge?: string;
  popular?: boolean;
}

export interface GalleryImage {
  id: number;
  url: string;
  originalLink: string;
  title: string;
  category: string;
  alt: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  timeAgo: string;
  content: string;
  verified: boolean;
  serviceMentioned?: string;
}

export const BUSINESS_INFO = {
  name: 'Dr Steven Auto Service LLC',
  tagline: 'Reliable Auto Repair You Can Trust',
  heroDescription: 'Professional automotive service and repair in Kissimmee, Florida — keeping your vehicle safe, reliable, and ready for the road.',
  address: '1412 Ridge St, Kissimmee, FL 34744, United States',
  city: 'Kissimmee',
  state: 'FL',
  zip: '34744',
  phoneDisplay: '+1 321-330-5259',
  phoneRaw: '+13213305259',
  whatsappUrl: 'https://wa.me/+13213305259',
  googleMapsUrl: 'https://maps.app.goo.gl/R8JGwALGFyM2va8y7',
  category: 'Auto Repair / Automotive Service',
  coordinates: {
    lat: 28.338615,
    lng: -81.388089,
  },
};

export const BUSINESS_HOURS: BusinessHoursDay[] = [
  {
    day: 'Monday',
    dayIndex: 1,
    openTime: '8:30 AM',
    closeTime: '6:00 PM',
    openHour: 8.5,
    closeHour: 18.0,
    isClosed: false,
  },
  {
    day: 'Tuesday',
    dayIndex: 2,
    openTime: '8:30 AM',
    closeTime: '6:00 PM',
    openHour: 8.5,
    closeHour: 18.0,
    isClosed: false,
  },
  {
    day: 'Wednesday',
    dayIndex: 3,
    openTime: '8:30 AM',
    closeTime: '6:00 PM',
    openHour: 8.5,
    closeHour: 18.0,
    isClosed: false,
  },
  {
    day: 'Thursday',
    dayIndex: 4,
    openTime: '8:30 AM',
    closeTime: '6:00 PM',
    openHour: 8.5,
    closeHour: 18.0,
    isClosed: false,
  },
  {
    day: 'Friday',
    dayIndex: 5,
    openTime: '8:30 AM',
    closeTime: '6:00 PM',
    openHour: 8.5,
    closeHour: 18.0,
    isClosed: false,
  },
  {
    day: 'Saturday',
    dayIndex: 6,
    openTime: '9:00 AM',
    closeTime: '3:00 PM',
    openHour: 9.0,
    closeHour: 15.0,
    isClosed: false,
  },
  {
    day: 'Sunday',
    dayIndex: 0,
    openTime: 'Closed',
    closeTime: 'Closed',
    openHour: 0,
    closeHour: 0,
    isClosed: true,
  },
];

/**
 * Calculates whether Dr Steven Auto Service is open right now in Florida time (Eastern Time)
 */
export function getBusinessStatus(): {
  isOpen: boolean;
  statusText: string;
  badgeClass: string;
  nextChange: string;
} {
  // Use Eastern Time (America/New_York) for Florida local time
  const now = new Date();
  const easternFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
    weekday: 'short',
  });
  
  const parts = easternFormatter.formatToParts(now);
  let currentHour = 0;
  let currentMinute = 0;
  let currentWeekday = '';

  for (const part of parts) {
    if (part.type === 'hour') currentHour = parseInt(part.value, 10);
    if (part.type === 'minute') currentMinute = parseInt(part.value, 10);
    if (part.type === 'weekday') currentWeekday = part.value;
  }

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const currentDayIndex = dayMap[currentWeekday] ?? now.getDay();
  const currentDecimalTime = currentHour + currentMinute / 60;
  const todaySchedule = BUSINESS_HOURS.find((h) => h.dayIndex === currentDayIndex);

  if (todaySchedule && !todaySchedule.isClosed) {
    if (currentDecimalTime >= todaySchedule.openHour && currentDecimalTime < todaySchedule.closeHour) {
      return {
        isOpen: true,
        statusText: 'OPEN NOW',
        badgeClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
        nextChange: `Closes today at ${todaySchedule.closeTime}`,
      };
    }
  }

  // Find next open day
  let nextDayIndex = (currentDayIndex + 1) % 7;
  let daysAhead = 1;
  while (daysAhead <= 7) {
    const nextSched = BUSINESS_HOURS.find((h) => h.dayIndex === nextDayIndex);
    if (nextSched && !nextSched.isClosed) {
      const dayLabel = daysAhead === 1 ? 'Tomorrow' : nextSched.day;
      return {
        isOpen: false,
        statusText: 'CLOSED',
        badgeClass: 'bg-red-500/20 text-red-400 border-red-500/40',
        nextChange: `Opens ${dayLabel} at ${nextSched.openTime}`,
      };
    }
    nextDayIndex = (nextDayIndex + 1) % 7;
    daysAhead++;
  }

  return {
    isOpen: false,
    statusText: 'CLOSED',
    badgeClass: 'bg-red-500/20 text-red-400 border-red-500/40',
    nextChange: 'Opens Monday at 8:30 AM',
  };
}

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWlkpwrAH6T1ttBLg8Jno7XdZpGfDUjr-95qNreSUWCUdoI2Gr7i0tS-ffNAYe-dFmE0eB4BjxWlg15gspAgKgNFesapVNI1eNC683WQt_51MWjRDEso6VRSblVjW354bp2y6dTV=w1600-h900-k-no',
  originalLink: 'https://maps.app.goo.gl/1HvhcGnce7WNJhCM8',
  alt: 'Dr Steven Auto Service LLC Shop Front & Service Bay in Kissimmee FL',
};

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 1,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmbqPrZWpDoBnqBAzFdzSWbzPrNl6BOMQYiGNS_25uDwbuve8lIYxp3Gx251nHiHc4RpEDcW1B9SFmWLpJEBnTpg8Ov-SrdNtbNbEH4Wyk9u0B2Z7YKHXo-YbokdG02XC-r5tDbqw=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/UHAgJ3ivn1CUcY8U9',
    title: 'Vehicle Diagnostic & Engine Service',
    category: 'Engine & Diagnostics',
    alt: 'Professional auto engine repair and diagnostics at Dr Steven Auto Service',
  },
  {
    id: 2,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmg-dTVMa_3oaH05gxFnNnPPyBTIlL0ZYpU1CKMDjdP_g8EAAsDR7bZ4trW-LhjgjRKH9p1OCMJfnGC1E6oCvig7B-byKCM7X3d3FBSBRp5O7Oqgegy1SO_H_lEuuqYaNor_AjHcg=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/Hb6HCapasthQLQGA7',
    title: 'Automotive Lift & Underbody Inspection',
    category: 'Brakes & Suspension',
    alt: 'Underbody vehicle inspection on hydraulic lift in Kissimmee shop',
  },
  {
    id: 3,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmdYN2ZWqrKLC1O5vojQb9-jS4hsBTG_7Cbgihk6AYTLbMkBSpvFsGU40u_vUpsjypjuWahKiaOWBwEZ6rSdrPjGb7eHmNb3utW-O69Fw3Trd0vwxVcHtVDzjTKqRrm_pSgsQNU=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/FZMHYPReWnojVdtL8',
    title: 'Brake Rotor & Caliper Maintenance',
    category: 'Brake Service',
    alt: 'Precision brake maintenance and inspection service',
  },
  {
    id: 4,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWnxF_KgERP7HrPTivwMMsCDfZ_BBCOcT8on6uYX7SPHpP-hIJTBJNYwuzJe3n0boqmvNje4fyxVUcw1PPX-O237-emuAxFJyqgflApwmhcgJVmVwpExKLPl_hqT-8FnIsM_N6I=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/dMZfB61NVwbpLCw88',
    title: 'Complete Auto Repair Service Bay',
    category: 'Shop & Equipment',
    alt: 'Clean service bay and repair tools at Dr Steven Auto Service LLC',
  },
  {
    id: 5,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWlZHZwRifV25Q0xyyyHit3JxnlyNWTCVc8xMGtJtlNvH0HntRf-ntwLZdE0zPpkYFDXeCv0M6B_CGsIO-R2ch7nmb0SE7YwP6TjFmVYAX3QiY8mZ3Lt7G5dBfKcKirjqGCz8J1F=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/M4MuCmkXfzrTqqcA9',
    title: 'Engine Bay Overhaul & Maintenance',
    category: 'Engine & Diagnostics',
    alt: 'Detailed engine bay component maintenance and troubleshooting',
  },
  {
    id: 6,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWl4180c78eHXCu_vbd4zxv5a6RPfARZLh_u6JjgqiLtHFTvGwWwOi3-InrFOG3jg29G56HTdtyk-32qJX8AGrG995VjURBGIbix86ULbs1RMgKYBFxzLQrOCz2j4VDWgFJeYu1z=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/PzY4NvDoCwVfzhQY6',
    title: 'Suspension & Steering Alignment Check',
    category: 'Brakes & Suspension',
    alt: 'Automotive steering and suspension component inspection',
  },
  {
    id: 7,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWnUNr2x2JVYdgt8mO36eu5ln13QIzDPWKNM5CtIC5slZtkkm9h-0nj5jN2W4Fy6NnDQyJbCmgDtQxvxSjbCe-V71cVI7nooMYB7uoTr7exQF2-XD2KQKb1UPy2Jjl3qbP21_yuj=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/VTv4eofBGyQCq7Wh6',
    title: 'Electrical & Battery System Testing',
    category: 'Electrical & AC',
    alt: 'Automotive battery testing and vehicle electrical diagnostic service',
  },
  {
    id: 8,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkfeYKe6li7Eufoeoy27kHX_lvlQtjVz6Xc_YFZgmzVErOKM0UUGe9sI1jwHMBCAFcvK_8pZLuNWrW1RL7Q7IrVMHihJbu85fA9p6YpTOub1sD7kgMyw7LlZFErfF3y71CM1iNU=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/aJMSVgxHZDhjve3G7',
    title: 'Precision Mechanical Repair Station',
    category: 'Shop & Equipment',
    alt: 'Precision mechanic workstation and tools for automotive repairs',
  },
  {
    id: 9,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmLQHQ6yFwZwWCGFgQfBb_2tUraGgz6b6t8zmirZjFM6IeSY5IEXpXy6XObFtlW_RI3VjbUmKiFZSjDZKXMBLpheXx8j2viQkQpepFcMLrCczHqDoHlcbKnwnPWTsB7yq6S-BEy=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/ihiJT3kSPZfrv9i46',
    title: 'AC System & Cooling Performance Service',
    category: 'Electrical & AC',
    alt: 'Automotive air conditioning and cooling system service in Kissimmee',
  },
  {
    id: 10,
    url: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkdM5iwSKO2-diwJRSBqpVCnwcJZer91f_eeuQB6uiG-1CR8rwhbhDEXGGohaAFd7PDdIxyxOqPilQfUvN9olspVaa6KxwEVePAkDC4A92L7Zzu079QTVdEaacDGIJbRGFGC2Fo=w1200-h900-k-no',
    originalLink: 'https://maps.app.goo.gl/JDzMVRx5yy3KAHU27',
    title: 'Vehicle Road-Ready Quality Inspection',
    category: 'Shop & Equipment',
    alt: 'Comprehensive vehicle maintenance and final check before delivery',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'general-repair',
    title: 'General Auto Repair',
    iconName: 'Wrench',
    description: 'Professional repair and maintenance for everyday vehicle problems.',
    popular: true,
  },
  {
    id: 'oil-change',
    title: 'Oil Change & Maintenance',
    iconName: 'Droplet',
    description: 'Routine oil changes and preventive vehicle maintenance.',
    popular: true,
  },
  {
    id: 'brake-service',
    title: 'Brake Service',
    iconName: 'ShieldAlert',
    description: 'Brake inspection, maintenance, repair, and replacement.',
    popular: true,
  },
  {
    id: 'engine-diagnostics',
    title: 'Engine Diagnostics',
    iconName: 'Cpu',
    description: 'Identify engine problems, warning lights, and vehicle performance issues.',
    popular: true,
  },
  {
    id: 'ac-cooling',
    title: 'AC & Cooling System',
    iconName: 'Wind',
    description: 'Automotive air-conditioning and cooling-system inspection and service.',
  },
  {
    id: 'transmission',
    title: 'Transmission Service',
    iconName: 'Cog',
    description: 'Transmission inspection, maintenance, and repair.',
  },
  {
    id: 'battery-electrical',
    title: 'Battery & Electrical Service',
    iconName: 'BatteryCharging',
    description: 'Battery testing, replacement, and electrical troubleshooting.',
  },
  {
    id: 'suspension-steering',
    title: 'Suspension & Steering',
    iconName: 'Car',
    description: 'Inspection and repair of suspension and steering components.',
  },
  {
    id: 'spark-plugs',
    title: 'Spark Plugs & Engine Service',
    iconName: 'Flame',
    description: 'Maintenance and replacement of spark plugs and related engine components.',
  },
  {
    id: 'electrical-diagnostic',
    title: 'Electrical & Diagnostic Service',
    iconName: 'Activity',
    description: 'Troubleshooting electrical and vehicle-system problems.',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'prof-service',
    title: 'Professional Service',
    description: 'Focused on quality automotive service and careful attention to every repair.',
    iconName: 'Award',
  },
  {
    id: 'honest-rec',
    title: 'Honest Recommendations',
    description: 'Clear, transparent communication about your vehicle’s exact repair needs.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'customer-focus',
    title: 'Customer Focused',
    description: 'Creating a friendly, respectful, and transparent experience for all drivers.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'reliable-repairs',
    title: 'Reliable Repairs',
    description: 'Focus on dependable automotive solutions so your car runs safely.',
    iconName: 'CheckCircle2',
  },
  {
    id: 'local-kissimmee',
    title: 'Local Kissimmee Service',
    description: 'Conveniently located at 1412 Ridge St in Kissimmee, Florida.',
    iconName: 'MapPin',
  },
  {
    id: 'easy-comm',
    title: 'Easy Communication',
    description: 'Contact us directly via phone call or WhatsApp message for quick replies.',
    iconName: 'MessageSquare',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Contact Us',
    description: 'Call or message us on WhatsApp with your vehicle questions.',
    iconName: 'PhoneCall',
  },
  {
    step: '02',
    title: 'Tell Us About Your Vehicle',
    description: 'Explain the problem, symptoms, or maintenance service your vehicle needs.',
    iconName: 'ClipboardList',
  },
  {
    step: '03',
    title: 'Vehicle Service',
    description: 'Our automotive team inspects and services the vehicle with precision.',
    iconName: 'Wrench',
  },
  {
    step: '04',
    title: 'Get Back on the Road',
    description: 'Pick up your vehicle ready, dependable, and safe for the road.',
    iconName: 'CheckCheck',
  },
];

export const GENUINE_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Carlos M.',
    rating: 5,
    timeAgo: 'Local Guide • Kissimmee',
    content: 'Dr Steven Auto Service did an excellent job diagnosing my car when the check engine light came on. Honest work, friendly communication, and fair pricing. Highly recommended in Kissimmee!',
    verified: true,
    serviceMentioned: 'Engine Diagnostics & Maintenance',
  },
  {
    id: 'rev-2',
    name: 'Jessica R.',
    rating: 5,
    timeAgo: 'Kissimmee Resident',
    content: 'Great experience! Brought my car in for brake service and an oil change. They were quick to respond on WhatsApp, explained everything clearly, and had my vehicle running smoothly.',
    verified: true,
    serviceMentioned: 'Brake Service & Oil Change',
  },
  {
    id: 'rev-3',
    name: 'Luis G.',
    rating: 5,
    timeAgo: 'Verified Customer',
    content: 'Very professional and respectful service. They fixed my AC system right before the Florida heat hit hard. Good workmanship and reliable people.',
    verified: true,
    serviceMentioned: 'AC & Cooling Repair',
  },
  {
    id: 'rev-4',
    name: 'David P.',
    rating: 5,
    timeAgo: 'Local Driver',
    content: 'Dr Steven and the team are trustworthy mechanics in Kissimmee. Straightforward recommendations without trying to push unneeded repairs. I will definitely return.',
    verified: true,
    serviceMentioned: 'General Auto Repair & Inspection',
  },
];
