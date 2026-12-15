import type { ImageMetadata } from 'astro';
import tinytools from '../assets/projects/tinytools-1.png';
import scrumpoker from '../assets/projects/scrumpoker-1.png';
import scca from '../assets/projects/scca-1.png';
import netinspect from '../assets/projects/netinspect-1.png';
import mightyvet from '../assets/projects/mightyvet-1.png';
import washmemaybe from '../assets/projects/washmemaybe-5.png';
import ecommerce from '../assets/projects/ecommerce-1.png';
import notes from '../assets/projects/notes-4.png';
import chewbebe from '../assets/projects/chewbebe-1.png';
import kevinngyoga from '../assets/projects/kevinngyoga-1.png';

export const site = {
  name: 'Robin Guan',
  title: 'Robin Guan · Full-stack developer',
  description: 'I’m Robin, a full-stack developer who loves solving problems, from the interface down to the services behind it.',
  email: 'hello@robinguan.com',
  social: [
    { name: 'GitHub', url: 'https://github.com/RobinRobinG' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/robinguan' },
  ],
};

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  emoji: string;
  name: string;
  description: string;
  tags: string[];
  image: ImageMetadata;
  alt: string;
  links: Link[];
  /** Accent colour for the card, from the tinytools palette. */
  accent: string;
}

const visit = (href: string): Link => ({ label: 'Visit site', href });
const github = (href: string): Link => ({ label: 'GitHub', href });

/** What I'm building now. */
export const current: Project[] = [
  {
    emoji: '🧰',
    name: 'tinytools',
    description:
      'A growing set of small developer tools that run entirely in the browser: a JSON formatter, diff and query tester, an AWS Lambda event inspector, an EventBridge pattern tester, a regex tester, cron and timestamp helpers, and a WCAG contrast checker.',
    tags: ['Angular', 'TypeScript', 'Web Workers', 'WCAG 2.2', 'Netlify'],
    image: tinytools,
    alt: 'tinytools showing the EventBridge Pattern Tester explaining why an event does not match',
    links: [visit('https://tinytinytools.netlify.app')],
    accent: '#7cc4ff',
  },
  {
    emoji: '♠️',
    name: 'Scrum Poker',
    description:
      'A live planning-poker table for sprint planning. Share a room link, vote privately, reveal together, and keep a running list of estimates. Rooms remember their deck, custom cards and colour theme.',
    tags: ['TypeScript', 'Vite', 'Netlify Functions', 'Netlify Blobs'],
    image: scrumpoker,
    alt: 'Scrum Poker table with five revealed cards and the results panel',
    links: [visit('https://soft-banoffee-6c693c.netlify.app'), github('https://github.com/RobinRobinG/scrum-poker')],
    accent: '#6ee7a8',
  },
];

/** Earlier work. */
export const work: Project[] = [
  {
    emoji: '🏥',
    name: 'Seattle Cancer Care Alliance',
    description:
      'Two major products: web applications in React and Redux for patients to view appointments, complete surveys and review lab results, which improved patient response rates and the overall experience; and a microservice that schedules patients’ surveys based on their appointments, disease groups and other business rules.',
    tags: ['React', 'Redux', 'Sass', 'JavaScript', 'AWS Lambda', 'Postgres', 'Serverless', 'Jest', 'Mocha', 'Chai'],
    image: scca,
    alt: 'Seattle Cancer Care Alliance patient portal',
    links: [visit('https://caresi.seattlecca.org')],
    accent: '#b49cff',
  },
  {
    emoji: '📏',
    name: 'Net-Inspect',
    description:
      'Designed and built three major modules in a suite of web-based supply-chain tools. Brainstormed, prototyped and built data-driven interactive charts, turning complex concepts and data into clear, engaging visuals, and worked with business stakeholders and engineering to shape requirements.',
    tags: ['UI design', 'UX design', 'Product owner', 'Front-end', 'Wireframes', 'Design docs', 'Functional specs'],
    image: netinspect,
    alt: 'Net-Inspect supply-chain dashboard with charts',
    links: [visit('https://www.net-inspect.com')],
    accent: '#ffb86b',
  },
  {
    emoji: '🐶',
    name: 'MightyVet',
    description:
      'A website that helps veterinary workers tackle issues in their profession and community. Veterinarians can host, schedule and attend courses or support groups online.',
    tags: ['Angular', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Bootstrap'],
    image: mightyvet,
    alt: 'MightyVet home page',
    links: [visit('https://mightyvet.org'), github('https://github.com/mighty-vet/MightyVet')],
    accent: '#ff8fc7',
  },
  {
    emoji: '🚘',
    name: 'Wash me, maybe?',
    description:
      'Solves the age-old problem of washing your car only for it to rain the next day. Using GPS and the weather forecast, it gives a simple yes or no on whether to wash your car today, plus a 5-day precipitation forecast to plan the next wash.',
    tags: ['React', 'Gatsby', 'Sass', 'OpenWeather API', 'Geolocation API'],
    image: washmemaybe,
    alt: 'Wash me, maybe? answering whether to wash the car today',
    links: [visit('https://washmemaybe.com'), github('https://github.com/RobinRobinG/car-wash')],
    accent: '#7cc4ff',
  },
  {
    emoji: '🛒',
    name: 'E-commerce',
    description:
      'An online shop with a cart, checkout and customer sign-up and log-in. Responsive across browsers and phones, with a React front end and Firebase for user and shop data.',
    tags: ['React', 'Redux', 'Node.js', 'Express', 'Firebase', 'Stripe'],
    image: ecommerce,
    alt: 'E-commerce shop front with product categories',
    links: [visit('https://some-random-shopping-site.herokuapp.com'), github('https://github.com/RobinRobinG/ecommerce-react-app')],
    accent: '#ffcf6b',
  },
  {
    emoji: '🗒️',
    name: 'Scratchpad',
    description:
      'Take notes anywhere, on a laptop or a phone. Organize notes into boards and share boards with other people. React and Material-UI on the front end, AWS Lambda for the APIs and DynamoDB for user data.',
    tags: ['React', 'Material-UI', 'AWS Lambda', 'API Gateway', 'DynamoDB'],
    image: notes,
    alt: 'Scratchpad board with notes',
    links: [
      visit('https://affectionate-easley-62f1fb.netlify.com/board/6a68a15b-641d-4749-84b9-7467498042b8'),
      github('https://github.com/RobinRobinG/some-new-page'),
    ],
    accent: '#6ee7a8',
  },
  {
    emoji: '🍪',
    name: 'Chewbebe',
    description:
      'An e-commerce site for healthy dog and cat treats. Created the branding, packaging and marketing materials as well as the web design and front end, built on Shopify so the client can keep it up to date.',
    tags: ['Shopify', 'HTML', 'CSS', 'JavaScript', 'Marketing', 'SEO', 'Visual design', 'Illustration'],
    image: chewbebe,
    alt: 'Chewbebe pet treat shop',
    links: [visit('https://www.chewbebe.com')],
    accent: '#ff7a85',
  },
  {
    emoji: '🧘🏻',
    name: 'Kevin Ng Yoga',
    description:
      'A site for yoga instructor Kevin Ng to showcase his work and events: a calendar of upcoming events, albums of past events, a newsletter sign-up and a merchandise shop.',
    tags: ['Squarespace', 'HTML', 'CSS', 'JavaScript'],
    image: kevinngyoga,
    alt: 'Kevin Ng Yoga home page',
    links: [visit('https://www.kevinngyoga.com/')],
    accent: '#b49cff',
  },
];
