/**
 * Central Wedding Configuration
 * All wedding details, dates, venue, events, RSVP integration, music, and theme palette
 * are stored here in one place for easy updates.
 */

export const weddingConfig = {
  projectTitle: 'Forever Together',

  couple: {
    image: '/characters/couple-ghibli.jpg',
    bride: {
      fullName: 'Sri Naga Sai Pratapa',
      shortName: 'Sri Naga Sai',
      familyName: 'Pratapa',
    },
    groom: {
      fullName: 'Sarat Chandra Karthik Bhamidipati',
      shortName: 'Sarat Chandra Karthik',
      familyName: 'Bhamidipati',
    },
  },

  families: {
    combinedTitle: 'PRATAPA & BHAMIDIPATI FAMILIES',
    brideFamilyTitle: 'PRATAPA FAMILY',
    groomFamilyTitle: 'BHAMIDIPATI FAMILY',
    brideParents: {
      father: 'Pratapa Mallaiah',
      mother: 'Pratapa Seshu',
    },
    brideSister: 'Pratapa Shanmukhi',
    groomParents: {
      father: 'Bhamidipati Venkata Nageswara Rao',
      mother: 'Bhamidipati Lakshmi Meenakshi Panyaram',
    },
    groomSister: 'Kalyani Bhamidipati',
    openingSubtitle: 'REQUEST THE PLEASURE OF YOUR COMPANY',
    heroSubtext: 'Together with their families, we invite you to celebrate their wedding.',
    closingMessage: 'Your Presence and Blessings Will Make Our Celebration Even More Special.',
  },

  dates: {
    celebrationDateDisplay: '20 FEBRUARY 2027',
    celebrationDateShort: '20 Feb 2027',
    muhurthamDateDisplay: '21 FEBRUARY 2027',
    muhurthamTimeDisplay: '12:25 AM',
    muhurthamNote: 'Midnight',
    // Exact ISO timestamp in Asia/Kolkata (+05:30) for the live countdown
    countdownTargetISO: '2027-02-21T00:25:00+05:30',
    countdownTimezone: 'Asia/Kolkata',
    countdownCompleteText: 'THE BEAUTIFUL DAY HAS ARRIVED!',
  },

  venue: {
    name: 'AAHWAN CONVENTION',
    address:
      '1st Ward, Sai Balaji Nagar, 1-23/1, 1st Lane, Ajit Singh Nagar, PNT Colony, Payikapuram, Vijayawada, Andhra Pradesh 520012.',
    googleMapsUrl: 'https://maps.app.goo.gl/uGwfKyXPyvCxT34U7',
  },

  events: [
    {
      id: 'wedding-dinner',
      title: 'Wedding Dinner',
      date: '20 February 2027',
      time: 'Night',
      venue: 'AAHWAN CONVENTION',
      description:
        'Join us for a warm wedding dinner and joyful evening celebration with family and friends.',
      iconType: 'lamp',
      isPlaceholderTime: false,
    },
    {
      id: 'wedding-muhurtham',
      title: 'Wedding Muhurtham',
      date: '21 February 2027',
      time: '12:25 AM (Midnight)',
      venue: 'AAHWAN CONVENTION',
      description:
        'The auspicious sacred hour when two souls unite in timeless South Indian tradition beneath jasmine garlands and Vedic blessings.',
      iconType: 'mangalsutra',
      isHighlighted: true,
      isPlaceholderTime: false,
    },
  ],

  rsvp: {
    heading: 'We Would Love to Have You With Us',
    subheading:
      'Kindly let us know if you will be able to grace the occasion with your presence and blessings.',
    // Supported providers: 'web3forms' | 'formspree' | 'google_forms' | 'unconfigured'
    provider: import.meta.env.VITE_RSVP_PROVIDER || 'unconfigured',
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
    googleForms: {
      actionUrl: import.meta.env.VITE_GOOGLE_FORM_ACTION_URL || '',
      entries: {
        name: import.meta.env.VITE_GOOGLE_FORM_ENTRY_NAME || '',
        phone: import.meta.env.VITE_GOOGLE_FORM_ENTRY_PHONE || '',
        guests: import.meta.env.VITE_GOOGLE_FORM_ENTRY_GUESTS || '',
        attending: import.meta.env.VITE_GOOGLE_FORM_ENTRY_ATTENDING || '',
        message: import.meta.env.VITE_GOOGLE_FORM_ENTRY_MESSAGE || '',
      },
    },
  },

  music: {
    // Custom wedding song in public/music/seetha-kalyanam.mp3
    url: '/music/seetha-kalyanam.mp3',
    title: 'Seetha Kalyana Vaibhogame',
  },

  theme: {
    warmIvory: '#FAF6EF',
    champagneBeige: '#E9DCC8',
    antiqueGold: '#B69A62',
    deepBrown: '#49382E',
    mutedSageGreen: '#879078',
    softCream: '#FFFDF8',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'events', label: 'Events' },
    { id: 'venue', label: 'Venue' },
    { id: 'rsvp', label: 'RSVP' },
  ],
};
