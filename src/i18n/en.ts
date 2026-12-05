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
    rooms: 'Rooms',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Guide',
    news: 'News',
  },
  pages: {
    rooms: {
      title: 'Rooms',
      lead: 'Our private Japanese-style rooms have 6 or 8 tatami mats. We leave out TVs on purpose, so you can feel Yakushima’s nature.',
    },
    cuisine: { title: 'Dining', lead: 'We serve fish from the waters around Yakushima, in season. Meals are served in your room.' },
    facilities: {
      title: 'Facilities',
      lead: 'About our single-story wooden inn, and ways to enjoy Yakushima.',
    },
    plans: {
      title: 'Plans',
      lead: 'Choose a plan and book it directly.',
    },
    access: { title: 'Access', lead: 'About 10 minutes by car from Yakushima Airport, and about 3–5 minutes by car from Anbo Port (high-speed ferry).' },
    sightseeing: { title: 'Sightseeing', lead: 'Anbo is a convenient base for early-morning hikes to Jomon Sugi and Mt. Miyanoura.' },
    guide: { title: 'Guide & FAQ', lead: 'Check-in and check-out, payment, cancellation, meals on hiking days and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['Yakushima’s local fish,', 'served in your room.'],
    lead: 'A minshuku in Anbo, on the east side of Yakushima, a World Natural Heritage site. It is also a convenient base for early-morning hikes to Jomon Sugi and Mt. Miyanoura.',
    introHeading: 'A small inn in Anbo, Yakushima',
    cards: {
      rooms: 'Quiet tatami rooms of 6 and 8 mats, with no TV',
      cuisine: 'Dinner of local Yakushima fish, in your room',
      facilities: 'About the inn, and ways to enjoy Yakushima',
      sightseeing: 'Jomon Sugi, Shiratani Unsuikyo, Matsumine Bridge',
      access: 'By plane and ferry, and parking',
      guide: 'Check-in, payment and boxed meals for hiking days',
    },
  },
  about: {
    concept: {
      body: [
        'Ippachi is a single-story wooden minshuku in a quiet, sunny spot just off the prefectural road in Anbo, Yakushima. Dinner is 11 dishes of fish from the waters around Yakushima, and, unusually for Yakushima, it is served in your room.',
        'Birdsong in the morning and evening, and a sky full of stars at night. We leave out TVs in the rooms on purpose, so you can feel Yakushima’s nature.',
      ],
    },
    story: {
      heading: 'The story of Ippachi',
      lead: 'A small single-story wooden minshuku in the village of Anbo, on the east side of Yakushima. Here is what matters to us.',
      episodes: [
        {
          kind: 'craft',
          label: 'What we care about',
          title: 'Local fish, different every day',
          body: [
            'Our dinner has no fixed menu. We serve 11 dishes of seasonal fish from the waters around Yakushima: sashimi, fried, grilled and simmered. We change the dishes every day so guests staying several nights never tire of them.',
          ],
        },
        {
          kind: 'land',
          label: 'This place',
          title: 'The mountains and river of Anbo',
          body: [
            'From Matsumine Bridge, about a 15-minute walk from the inn, you can look over the Anbo River gorge and the village of Anbo. From our parking lot you can see Mt. Myojo, long revered by the people of Anbo as a sacred mountain.',
          ],
        },
        {
          kind: 'future',
          label: 'Looking ahead',
          title: 'Relax in Yakushima’s nature',
          body: [
            'On the day of an early-morning hike to Jomon Sugi or Mt. Miyanoura, we can make your breakfast into a boxed lunch. After a day on the mountain, rest well in your quiet room. We hope to welcome you warmly, so that you will want to stay with us again.',
          ],
        },
      ],
    },
    local: {
      heading: 'About Anbo, Yakushima',
      lead: 'A village on the east side of Yakushima, close to the starting points for Jomon Sugi, Mt. Miyanoura and Yakusugi Land. A supermarket, restaurants and souvenir shops are within a 10-minute walk.',
      items: [
        {
          title: 'World Heritage forests',
          text: 'For Jomon Sugi and Shiratani Unsuikyo, we can introduce our partner eco-tour guides.',
        },
        { title: 'Birds & stars', text: 'Birdsong in the morning and evening, and a starry sky at night. Mt. Myojo and Mt. Tachu can be seen from the parking lot.' },
        { title: 'Anbo village', text: 'From Matsumine Bridge, about 15 minutes on foot, you can look out over the Anbo River gorge and the village.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: 'Japanese-style room (6 or 8 mats)',
        text: 'Fully private tatami rooms in our single-story wooden building, with a hibiscus hedge outside the window.',
        size: '6 or 8 tatami mats',
        beds: '',
        capacity: '',
        view: '',
        facilities: ['Wi-Fi', 'Intercom', 'No TV', 'Shared toilets and washrooms'],
      },
    ],
    amenities: {
      heading: 'Amenities & shared facilities',
      items: [
        'Towels and bath towels',
        'Shampoo, conditioner, body soap and hair dryers (in the bath)',
        'No toothbrushes or yukata robes; please bring your own',
        '4 toilets with bidet seats and 2 washrooms (shared)',
        'Shared refrigerator at the entrance',
        'Drying area, also for hiking gear',
      ],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'In your room',
        time: '18:30–19:00',
        text: 'Eleven dishes of fish from the waters around Yakushima, in season: sashimi, fried, grilled and simmered dishes and more. There is no set menu, and it changes daily so guests staying several nights can enjoy it too.',
      },
      {
        name: 'Breakfast',
        style: 'In your room',
        time: '7:00–8:00',
        text: 'On days you leave early for a hike, breakfast can be changed to a boxed meal (same price). Boxed lunches (600 yen each) can also be ordered at check-in.',
      },
    ],
    menu: {
      heading: 'Local Yakushima fish',
      note: 'The menu changes with the season and the day’s catch.',
      items: [
        'Fish from the waters around Yakushima, in season',
        'Eleven dishes, including sashimi, fried, grilled and simmered dishes',
        'We do not sell drinks, so you are welcome to bring your own (there are shops nearby)',
      ],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us before booking about food allergies.',
    },
  },
  facilities: {
    items: [
      {
        name: 'The building',
        hours: '',
        text: 'Tatami rooms line our single-story wooden building. A large panel of Jomon Sugi covers a wall at the entrance.',
      },
      {
        name: 'Bath',
        hours: 'Until 22:00',
        text: 'Separate indoor baths for men and women (not a hot spring).',
      },
      {
        name: 'Hiking preparation',
        hours: '',
        text: 'Maps of Yakushima, timetables and guidebooks are in the hallway. There is a drying area for hiking gear.',
      },
    ],
    activities: {
      heading: 'Enjoying Yakushima',
      items: [
        {
          name: 'Eco-tour guides',
          text: 'We introduce Jomon Sugi trekking (11,000 yen per person) and Shiratani Unsuikyo (10,000 yen per person) at special Ippachi prices with our partner guide company. The guide picks you up and drops you off at the inn.',
          note: 'Jomon Sugi & Shiratani Unsuikyo',
        },
        {
          name: 'Stars & birds',
          text: 'Enjoy a sky full of stars at night and birdsong in the morning and evening.',
          note: 'Around the inn',
        },
        {
          name: 'Harutahama Beach',
          text: 'A swimming beach in summer, with tide pools in raised coral reef. You may even see a rocket launch from Tanegashima.',
          note: 'Summer',
        },
      ],
    },
  },
  plans: {
    note: 'Prices are per adult per night (tax included) and vary by season. Winter (December–February) discounts and a student discount (1,000 yen off for university and vocational students with ID) are also available.',
    perPerson: 'Per adult',
    empty: 'There are no plans available at the moment.',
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
    parking: { heading: 'Parking', text: 'Free parking for about 15 cars (buses can also park).' },
    shuttle: {
      heading: 'Pick-up',
      text: 'We do not offer pick-up. Roads and ferries may stop in heavy rain or typhoons, so please check the service status before your trip.',
    },
  },
  sightseeing: {
    spots: [
      {
        name: 'Jomon Sugi & Mt. Miyanoura',
        distance: 'Base for early hikes',
        text: 'Anbo is close to the trailheads, making early-morning starts easy. We can also introduce our partner guides.',
      },
      {
        name: 'Matsumine Bridge',
        distance: 'About 15 min on foot',
        text: 'A bridge 80 m above the V-shaped Anbo River gorge, with the village on the sea side and trees and wild birds on the mountain side.',
      },
      {
        name: 'Harutahama Beach',
        distance: 'Summer swimming beach',
        text: 'Tide pools in raised coral reef.',
      },
      {
        name: 'Mt. Myojo',
        distance: 'Seen from the inn',
        text: 'A mountain where the people of Anbo have long made mountain pilgrimages.',
      },
    ],
    course: {
      heading: 'Walks around the inn',
      lead: 'Places you can walk to from the inn.',
      steps: [
        { time: 'Within 10 min on foot', title: 'Supermarket, restaurants, souvenir shops', text: '' },
        { time: 'About 15 min on foot', title: 'Matsumine Bridge', text: 'Views of the Anbo River gorge and the village' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Guide',
      items: [
        { label: 'Check-in', value: 'From 16:00' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Meals', value: 'Breakfast 7:00–8:00, dinner 18:30–19:00 (both in your room)' },
        {
          label: 'Payment',
          value: 'Credit cards cannot be used at the inn (online card payment on booking sites is available)',
        },
        { label: 'Children', value: 'Please contact us about stays with children of elementary school age or younger' },
        { label: 'Smoking', value: 'No smoking inside (smoking area by the entrance)' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 3 days before', value: '80% of the room charge' },
        { label: 'On the day / no-show', value: '100% of the room charge' },
      ],
      note: 'This is the policy shown on the inn’s official website.',
    },
    faq: {
      heading: 'FAQ',
      items: [
        {
          q: 'What about meals when I leave early for a hike?',
          a: 'Breakfast can be changed to a boxed meal (same price). Boxed lunches (600 yen each) can also be ordered at check-in.',
        },
        {
          q: 'Can you introduce a guide?',
          a: 'For guests who book through Jalan or Rakuten Travel, we introduce our partner eco-tour guides at special Ippachi prices (Jomon Sugi trekking 11,000 yen per person, plus 2,000 yen for the round-trip hiking bus and a 1,000 yen conservation fee). Tours may be cancelled in heavy rain, and a guide may not always be available.',
        },
        {
          q: 'Can I bring my own drinks?',
          a: 'Yes. We do not sell drinks, so you are welcome to bring alcohol or soft drinks. There are shops nearby.',
        },
        {
          q: 'Is there a TV in the room?',
          a: 'We leave out TVs on purpose, so you can feel Yakushima’s nature. Free Wi-Fi is available.',
        },
        {
          q: 'Is there a student discount?',
          a: 'University and vocational school students get 1,000 yen off by showing their student ID.',
        },
      ],
    },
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
  news: {
    heading: 'News',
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
