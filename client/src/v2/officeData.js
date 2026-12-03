// Office location pages (/offices/<slug>). Only offices with confirmed details are listed here; the footer links an office
// to its page when its footer label is in `labels`. Used by the page, the footer, the sitemap/SEO (server) and the chatbot.
export const OFFICES = [
  {
    slug: 'dubai',
    city: 'Dubai',
    title: 'Dubai Office',
    labels: ['Dubai', 'Dubai Office'], // footer entries that link here
    address: ['Office No. 2103, Burj Al Salam,', 'Trade Centre First – Plot No. 37-0,', 'Dubai, United Arab Emirates'],
    phone: '+971 50 450 4026',
    email: 'contactus@dsklegal.com',
    website: 'dsklegal.ae',
    mapQuery: 'Burj Al Salam, Trade Centre First, Dubai, United Arab Emirates',
  },
  {
    slug: 'abu-dhabi',
    city: 'Abu Dhabi',
    title: 'Abu Dhabi Office',
    labels: ['Abu Dhabi', 'Abu Dhabi Office'],
    address: ['29073, 3112, 31 Tamouh Tower, ADGM,', 'Abu Dhabi, United Arab Emirates'],
    phone: '+971 50 450 4026',
    email: 'contactus@dsklegal.com',
    website: 'dsklegal.ae',
    mapQuery: 'Tamouh Tower, Al Reem Island, Abu Dhabi, United Arab Emirates',
  },
];
export const officeFor = (label) => OFFICES.find((o) => o.labels.some((l) => l.toLowerCase() === String(label).trim().toLowerCase()));
export const officeBySlug = (slug) => OFFICES.find((o) => o.slug === slug);
