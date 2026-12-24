// All website text, cards, and image paths live in this one easy file.
// Edit anything here to update the page without touching component code.

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
  { label: 'Services', href: '#services' },
  { label: 'Trainers', href: '#trainers' },
];

export const HERO_STATS = [
  { value: '500+', label: 'MEMBERS' },
  { value: '50+', label: 'TRAINERS' },
];

export const FACILITIES = [
  {
    icon: 'trainer',
    title: '1 - 1 Trainer',
    text: 'Personalized training tailored to your goals, with full attention from a certified expert to maximize results.',
    tint: '#ebe8f7',
  },
  {
    icon: 'nutrition',
    title: 'Nutrition Plan',
    text: 'Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets.',
    tint: '#e2f2ea',
  },
  {
    icon: 'equipment',
    title: 'Exclusive Instruments',
    text: 'Fully equipped with the latest smart technology to deliver precise, high-quality output and results.',
    tint: '#fcf4df',
  },
  {
    icon: 'shower',
    title: 'Shower Facility',
    text: 'Clean, private, and fully equipped showers with hot water and premium amenities for your comfort.',
    tint: '#e0f3f8',
  },
  {
    icon: 'locker',
    title: 'Personal Locker',
    text: 'Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access.',
    tint: '#fbe5e8',
  },
  {
    icon: 'community',
    title: 'Fitness Community',
    text: 'A motivating global fitness community with expert trainers, group workouts, and modern facilities.',
    tint: '#eaedf3',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    icon: 'growth',
    title: 'Growth',
    text: 'Our mission is to drive growth & improve progress.',
    color: '#ffe07d',
  },
  {
    icon: 'revenue',
    title: 'Results',
    text: 'Built to track strength, stamina, and steady wins.',
    color: '#7cd4b0',
  },
];

export const SERVICES = [
  {
    title: 'Personal Training',
    image: '/images/service-training.png',
    color: '#dff4b1',
    ring: '#eef9d5',
  },
  {
    title: 'Assessments',
    image: '/images/service-assessment.png',
    color: '#b8dce8',
    ring: '#d7edf4',
  },
  {
    title: 'Group Fitness Classes',
    image: '/images/service-group.png',
    color: '#dbb6f7',
    ring: '#edd8fc',
  },
  {
    title: 'Nutrition Coaching',
    image: '/images/service-nutrition.png',
    color: '#ffb7be',
    ring: '#ffd6da',
  },
];

export const EXPERIENCE_IMAGES = [
  '/images/exp-1.png',
  '/images/exp-2.png',
  '/images/exp-3.png',
  '/images/exp-4.png',
];

export const TRAINERS = [
  { name: 'Alex Carter', role: 'Strength Coach', image: '/images/trainer-1.png' },
  { name: 'Iron Zen', role: 'Fitness Coach', image: '/images/trainer-2.png' },
  { name: 'FlexFuel', role: 'Cardio Trainer', image: '/images/trainer-3.png' },
  { name: 'Andy Joy', role: 'Bodybuilding Coach', image: '/images/trainer-4.png' },
];

export const TESTIMONIALS = [
  {
    name: 'Celia Almeda',
    role: 'Corporate Professional',
    avatar: '/images/avatar-1.png',
    quote:
      'Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!',
    bg: 'linear-gradient(145deg, #ffd1d7 0%, #ffb7c2 100%)',
  },
  {
    name: 'Caleb Hart',
    role: 'Fitness Enthusiast',
    avatar: '/images/avatar-2.png',
    quote:
      "The strength and conditioning program here has taken my performance to the next level. I've gained muscle, endurance, and confidence!",
    bg: 'linear-gradient(145deg, #ffebc7 0%, #ffd89b 100%)',
  },
  {
    name: 'Harper Quinn',
    role: 'Homemaker',
    avatar: '/images/avatar-3.png',
    quote:
      'I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly.',
    bg: 'linear-gradient(145deg, #c7f2db 0%, #9ee6c0 100%)',
  },
];

export const BLOG_CATEGORIES = [
  'Medical Knowledge',
  'Bodybuilding',
  'Healthy Food',
  'Wellness',
  'Life Style',
  'Diet',
  'Recovery',
  'Fitness',
];

export const BLOG_QUICK_LINKS = [
  '5 Warm-Up Habits Every Runner Needs',
  'How to Build Stamina in 30 Days',
];

export const FOOTER_LINKS = {
  explore: [
    { label: 'Facilities', href: '#facilities' },
    { label: 'Services', href: '#services' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Testimonials', href: '#testimonials' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Blog & Tips', href: '#blog' },
    { label: 'Privacy Policy', href: '#home' },
    { label: 'Terms & Conditions', href: '#home' },
  ],
};
