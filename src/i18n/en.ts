import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Minshuku Ippachi | A Local-Fish Inn in Anbo, Yakushima (Sample Site)',
    description: 'A sample website for Minshuku Ippachi, an inn known for local fish dishes in Anbo, Yakushima, Kagoshima.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Minshuku Ippachi',
  area: 'ANBO, YAKUSHIMA',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot springs',
    sightseeing: 'Explore',
    guide: 'Before booking',
    access: 'Getting here',
    faq: 'Q&A',
    story: 'Concept',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Local fish from the waters around Yakushima, served with the seasons. Meals are served in your room.' },
    rooms: { title: 'Rooms', lead: 'All private Japanese-style rooms of 6 or 8 tatami. We have deliberately left out TVs so you can feel Yakushima’s nature.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'Our single-story wooden house.' },
    onsen: { title: 'Hot springs', lead: '' },
    sightseeing: { title: 'Explore the area', lead: 'Anbo is a convenient base for early climbs to Jomon Sugi and Mt. Miyanoura. Here are places we often recommend.' },
    guide: { title: 'Before booking', lead: 'A few things we would like you to know before you book, so your stay goes smoothly.' },
    access: { title: 'Getting here', lead: 'About 10 minutes by car from Yakushima Airport, and 3–5 minutes from Anbo Port (high-speed ferry).' },
    faq: { title: 'Q&A', lead: 'Frequently asked questions. Please call us with anything else.' },
    story: { title: 'Concept', lead: 'The story of a small single-story wooden inn in Anbo, Yakushima.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check this room',
    call: 'Call',
  },
  home: {
    title: ['Local fish that changes', 'every day, in Anbo.'],
    message: {
      heading: 'A single-story wooden inn\nwhere you feel Yakushima’s nature',
      body: [
        'Ippachi is a guesthouse in Anbo, on the east side of Yakushima, a World Natural Heritage island. It sits in a quiet, sunny spot a little off the prefectural road, convenient for early climbs to Jomon Sugi and Mt. Miyanoura.',
        'We serve fish from the waters around Yakushima, with the seasons. Birdsong in the morning and evening, and a sky full of stars at night: take your time to feel Yakushima’s nature.',
      ],
      signature: '',
    },
    cards: {
      cuisine: 'Eleven dishes of local fish, changed every day even for longer stays.',
      rooms: 'Private Japanese-style rooms of 6 or 8 tatami, deliberately without TVs.',
      facilities: 'A Jomon Sugi panel at the entrance, and island maps and timetables in the hall.',
      sightseeing: 'Handy for early climbs to Jomon Sugi. Matsumine Bridge is a 15-minute walk.',
      guide: 'Shared toilets and washbasins, cash at the inn, and more. Please read before booking.',
      access: 'About 10 minutes by car from Yakushima Airport. Free parking for about 15 cars.',
      story: 'The story of a small single-story wooden inn in Anbo, Yakushima.',
    },
    location: {
      heading: 'Anbo, east Yakushima',
      rows: [
        { label: 'From Yakushima Airport (car)', value: 'About 10 min' },
        { label: 'From Anbo Port (car)', value: 'About 3–5 min' },
        { label: 'To Matsumine Bridge', value: 'About 15 min walk' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'A sunny single-story wooden inn',
        body: ['Ippachi is a single-story wooden guesthouse in a quiet, sunny spot a little off the prefectural road in Anbo, Yakushima. A hibiscus hedge grows outside the windows.'],
      },
      {
        title: 'No TV, on purpose',
        body: ['Birdsong in the morning and evening, and a sky full of stars at night. We want you to feel Yakushima’s nature, so we have deliberately left TVs out of the rooms.'],
      },
      {
        title: 'Local fish that changes every day',
        body: [
          'Dinner has no fixed menu. We prepare eleven dishes of fish from the waters around Yakushima, with the seasons: sashimi, fried, grilled and simmered dishes. We change them every day so guests on longer stays never tire of them.',
        ],
      },
      {
        title: 'Anbo, a village shaped by Yakushima cedar',
        body: [
          'Anbo is the birthplace of Tomari Jochiku, who in the Edo period petitioned to log Yakushima cedar and so supported island life. In 1923 a trolley line was laid to carry timber down from the mountains. From our parking lot you can see Mt. Myojo, long revered as a mountain of pilgrimage.',
        ],
      },
    ],
  },

  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: 'Japanese-style room (6 or 8 tatami)',
        text: 'Fully private Japanese-style rooms in our single-story wooden house, with a hibiscus hedge outside the window.',
        size: '6 or 8 tatami',
        beds: '',
        capacity: '',
        view: '',
        facilities: ['Wi-Fi', 'Intercom', 'No TV', 'Shared toilets and washbasins'],
      },
    ],
    amenities: {
      heading: 'Amenities and facilities',
      items: [
        'Towels and bath towels',
        'Shampoo, conditioner, body soap and hair dryer (in the bath)',
        'No toothbrushes or yukata; please bring your own',
        'Four toilets with bidet seats and two washrooms (shared)',
        'A shared refrigerator at the entrance',
        'A drying area for hiking gear',
      ],
    },
  },
  cuisine: {
    promises: [
      'We cook with fish from the waters around Yakushima',
      'The dishes change every day',
      'Meals are served in your room',
      'On hiking days, breakfast can be a lunch box',
    ],
    meals: [
      {
        name: 'Dinner',
        style: 'In your room',
        time: '18:30–19:00',
        text: 'Eleven dishes of fish from the waters around Yakushima, with the seasons: sashimi, fried, grilled and simmered dishes. There is no fixed menu; it changes daily so longer-stay guests can enjoy it too.',
      },
      {
        name: 'Breakfast',
        style: 'In your room',
        time: '7:00–8:00',
        text: 'On days you climb early to Jomon Sugi or Mt. Miyanoura, breakfast can be a lunch box (same price). Lunch boxes (600 yen each) can also be ordered at check-in.',
      },
    ],
    menu: {
      heading: 'Local Yakushima fish',
      note: 'The menu changes with the season and the day’s fish.',
      items: [
        'Fish from the waters around Yakushima, with the seasons',
        'Eleven dishes: sashimi, fried, grilled, simmered and more',
        'We do not sell drinks, so please bring your own (there are shops nearby)',
      ],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us about food allergies before booking.',
    },
  },
  facilities: {
    items: [
      {
        name: 'The house',
        hours: '',
        text: 'Japanese-style rooms line our single-story wooden house. A large panel of Jomon Sugi covers the entrance wall.',
      },
      {
        name: 'Baths',
        hours: 'Until 22:00',
        text: 'One indoor bath each for men and for women (not a hot spring).',
      },
      {
        name: 'Hiking preparation',
        hours: '',
        text: 'Maps of Yakushima, timetables and guidebooks in the hall, and a drying area for hiking gear.',
      },
      {
        name: 'Eco-tour guides',
        hours: '',
        text: 'We introduce partner guides for Jomon Sugi trekking and Shiratani Unsuikyo at an “Ippachi price.” The guide picks you up at the inn.',
      },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, tax included, and vary by season. Winter (December–February) discounts and a student discount (1,000 yen off with a university or vocational school student ID) are available.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '1444-15 Anbo, Yakushima-cho, Kumage-gun, Kagoshima 891-4311',
    map: 'Map',
    mapQuery: '鹿児島県熊毛郡屋久島町安房1444-15',
    routes: [
      { label: 'By plane', value: 'About 10 minutes by car or 15 minutes by bus from Yakushima Airport.' },
      { label: 'By ferry (Anbo Port)', value: 'About 3–5 minutes by car or 15 minutes on foot from Anbo Port (high-speed ferry).' },
      { label: 'By ferry (Miyanoura Port)', value: 'About 20–30 minutes by car or 30 minutes by bus from Miyanoura Port.' },
      { label: 'By bus', value: 'About 12 minutes on foot from the "Chuo" bus stop.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking (about 15 cars; buses can park too).' },
    shuttle: {
      heading: 'Pick-up',
      text: 'We do not offer pick-up. Heavy rain and typhoons can close roads and stop ferries, so please check before you travel.',
    },
  },
  sightseeing: {
    spots: [
      {
        name: 'Jomon Sugi and Mt. Miyanoura',
        distance: 'Base for early climbs',
        text: 'Anbo is close to the trailheads and easy to leave from early. We can also introduce partner guides.',
      },
      {
        name: 'Matsumine Bridge',
        distance: 'About 15 min walk',
        text: 'A bridge 80 m above the V-shaped gorge of the Anbo River, with Anbo village toward the sea and trees and wild birds toward the mountains.',
      },
      {
        name: 'Haruta Beach',
        distance: 'Summer swimming beach',
        text: 'Tide pools in raised coral reef. You may even see a rocket launch from Tanegashima.',
      },
      {
        name: 'Mt. Myojo',
        distance: 'Seen from the inn',
        text: 'A mountain where Anbo villagers have long made pilgrimages.',
      },
    ],
    course: {
      heading: 'Walks around the inn',
      lead: 'Places within walking distance.',
      steps: [
        { time: 'Within 10 min walk', title: 'Supermarket, diner and souvenir shop', text: '' },
        { time: 'About 15 min walk', title: 'Matsumine Bridge', text: 'Views over the Anbo River gorge and the village.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'From 16:00' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Meals', value: 'Breakfast 7:00–8:00, dinner 18:30–19:00 (both in your room)' },
        {
          label: 'Payment',
          value: 'Credit cards are not accepted at the inn (online card payment on booking sites is available)',
        },
        { label: 'Children', value: 'Please contact us about stays with children of elementary school age or younger' },
        { label: 'Smoking', value: 'Non-smoking inside (smoking area outside the entrance)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 3 days before', value: '80% of the room charge' },
        { label: 'Same day / no-show', value: '100% of the room charge' },
      ],
      note: 'As stated on our official website.',
    },
    before: [
      { title: 'Toilets and washrooms are shared', text: 'There are four toilets with bidet seats and two washrooms. Baths are separate for men and women, until 22:00.' },
      { title: 'No TV in the rooms', text: 'We left them out on purpose so you can feel Yakushima’s nature. Wi-Fi is free.' },
      { title: 'Please bring a toothbrush and nightwear', text: 'Towels, bath towels, shampoo and so on are provided.' },
      { title: 'No pick-up service', text: 'Heavy rain and typhoons can close roads and stop ferries. Please check before you travel.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Meals',
        items: [
          {
            q: 'What about meals when I leave early to hike?',
            a: 'Breakfast can be a lunch box (same price). Lunch boxes (600 yen each) can also be ordered at check-in.',
          },
          {
            q: 'Can I bring drinks?',
            a: 'Yes. We do not sell drinks, so please bring alcohol or soft drinks with you. There are shops nearby.',
          },
        ],
      },
      {
        heading: 'Hiking and guides',
        items: [
          {
            q: 'Can you introduce a guide?',
            a: 'For guests booking through Jalan or Rakuten Travel, we introduce partner eco-tour guides at an “Ippachi price” (Jomon Sugi trekking 11,000 yen and Shiratani Unsuikyo 10,000 yen per person; for Jomon Sugi, the hiking bus round trip of 2,000 yen and a 1,000 yen contribution are extra). Tours may be cancelled for heavy rain, and a guide may not always be available.',
          },
        ],
      },
      {
        heading: 'Rooms and rates',
        items: [
          {
            q: 'Is there a TV in the room?',
            a: 'We left TVs out on purpose so you can feel Yakushima’s nature. Free Wi-Fi is available.',
          },
          {
            q: 'Is there a student discount?',
            a: 'University and vocational school students get 1,000 yen off with a student ID.',
          },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also contact us by phone, fax or email.',
    phoneLabel: 'Phone / fax',
    phone: '+81-997-49-7118',
    hours: 'Email: jun7118@gold.ocn.ne.jp',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  variants: {
    a: {
      hero: ['Walk the Yakushima forest,', 'savor local fish.'],
      concept: 'A small single-story wooden minshuku in Anbo, Yakushima. We serve local fish that changes every day and help you plan your hikes.',
      points: [
        { title: 'Local fish, every day', body: 'Eleven dishes of fish from around Yakushima, changed daily even for long stays.' },
        { title: 'Rooms without TV', body: 'Enjoy birdsong and starry skies — the nature of Yakushima.' },
        { title: 'Handy for early hikes', body: 'On hiking days to Jomon Sugi, breakfast can be packed as a lunch box.' },
      ],
    },
    b: {
      hero: 'In Anbo, Yakushima',
      intro:
        'In a quiet spot in Anbo, on the east side of Yakushima, is a small single-story wooden minshuku. Birdsong in the morning and evening, and a sky full of stars at night. In the evening, local fish from around Yakushima is served in your room.',
      closing: 'Relax to the sounds of Yakushima’s nature.',
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Please make breakfast a boxed meal on the day we hike to Jomon Sugi.',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
