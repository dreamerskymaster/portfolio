export interface Hobby {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  media: {
    type: 'image' | 'video';
    src: string;
    alt: string;
    caption?: string;
  }[];
  highlights: string[];
  /** A true anecdote in Ajith's words; leave unset rather than invent one. */
  funFact?: string;
}

export const hobbies: Hobby[] = [
  {
    id: 'travelling',
    name: 'Cultural Exploration & Travel',
    description: 'Exploring new places, cultures, and experiences around the world. From bustling cities to serene mountains, every journey teaches me something new and broadens my perspective on global manufacturing practices.',
    icon: 'plane',
    color: 'from-blue-500 to-purple-600',
    media: [
      { type: 'image', src: '/hobbies/IMG_2481.webp', alt: 'Ajith standing in a park with the city skyline behind him' },
      { type: 'image', src: '/hobbies/IMG_1651.webp', alt: 'Boston waterfront pier under a cloudy sky' },
      { type: 'image', src: '/hobbies/Snapchat-186579657.webp', alt: 'City skyline across the water on a clear day' },
      { type: 'image', src: '/hobbies/IMG20240927181857.webp', alt: 'A large yacht on the water at dusk' },
      { type: 'image', src: '/hobbies/IMG20241010181331.webp', alt: 'City street with evening traffic at dusk' },
      { type: 'image', src: '/hobbies/Snapchat-1818034525.webp', alt: 'Autumn leaves over a city street' },
      { type: 'image', src: '/hobbies/Snapchat-1952597326.webp', alt: 'City intersection with tall buildings at dusk' },
      { type: 'image', src: '/hobbies/Snapchat-662689688.webp', alt: 'Looking up a street between tall buildings' },
      { type: 'image', src: '/hobbies/Snapchat-1972145851.webp', alt: 'Office building with an American flag on the roof' },
      { type: 'video', src: '/hobbies/IMG_2425.mp4', alt: 'Granite obelisk monument with an American flag' },
      { type: 'video', src: '/hobbies/IMG_2431.mp4', alt: 'Park path leading to a statue on a sunny day' },
      { type: 'video', src: '/hobbies/IMG_2572.mp4', alt: 'Brick entrance decorated with flowers and a street clock' },
      { type: 'video', src: '/hobbies/IMG_2797.mp4', alt: 'Green hills seen from a car window' },
      { type: 'video', src: '/hobbies/IMG_0130.mp4', alt: 'Crowd watching fireworks through trees strung with lights' },
      { type: 'video', src: '/hobbies/IMG_2639.mp4', alt: 'Fireworks at night' }
    ],
    highlights: [
      'Experienced diverse cultures',
      'Captured stunning landscapes'
    ]
  },
  {
    id: 'cooking',
    name: 'Culinary Arts & Innovation',
    description: 'Creating delicious meals and experimenting with different cuisines. From traditional recipes to fusion experiments, cooking develops my creativity and attention to detail - skills that translate well to process optimization.',
    icon: 'utensils',
    color: 'from-orange-500 to-red-600',
    media: [
    ],
    highlights: [
      'Experimented with fusion cuisine',
      'Hosted dinner parties',
      'Learned from different cultures'
    ]
  },
  {
    id: 'cuisine-exploration',
    name: 'Global Cuisine Discovery',
    description: 'Adventurous foodie exploring authentic flavors from around the world. Every new dish is a journey of taste and culture, teaching me about diverse approaches to problem-solving and innovation.',
    icon: 'utensils',
    color: 'from-green-500 to-teal-600',
    media: [
      { type: 'image', src: '/hobbies/IMG_2537.webp', alt: 'Burger with waffle fries and a pickle' },
      { type: 'image', src: '/hobbies/IMG_2538.webp', alt: 'Blackened fish over vegetables' },
      { type: 'image', src: '/hobbies/CAB3B256-F15D-4059-AF1F-C3EEFF4E5A16.webp', alt: 'Crispy chicken sandwich with lettuce and tomato' },
      { type: 'image', src: '/hobbies/IMG_2536.webp', alt: 'Brunch plate at a restaurant' },
      { type: 'video', src: '/hobbies/IMG_0755.mp4', alt: 'Blackened salmon with mashed potatoes and corn, with an iced tea' },
      { type: 'video', src: '/hobbies/IMG_1304.mp4', alt: 'Two shared plates at dinner' }
    ],
    highlights: [
      'Visited authentic local restaurants',
      'Learned cooking techniques',
      'Documented food experiences'
    ]
  },
  {
    id: 'biking',
    name: 'Cycling & Outdoor Fitness',
    description: 'Cycling through different terrains and exploring the world on two wheels. From city rides to mountain trails, biking keeps me active, builds endurance, and teaches me about sustainable transportation solutions.',
    icon: 'bike',
    color: 'from-yellow-500 to-orange-600',
    media: [
    ],
    highlights: [
      'Explored mountain trails',
      'Joined cycling groups',
      'Maintained fitness routine'
    ]
  },
  {
    id: 'hiking',
    name: 'Mountain Hiking & Adventure',
    description: 'Conquering trails and reaching new heights. Hiking teaches me perseverance, strategic planning, and rewards me with breathtaking views and a sense of accomplishment that translates to tackling complex engineering challenges.',
    icon: 'mountain',
    color: 'from-emerald-500 to-green-600',
    media: [
      { type: 'image', src: '/hobbies/IMG_2914.webp', alt: 'Rocky shoreline at sunset' },
      { type: 'image', src: '/hobbies/IMG_1963.webp', alt: 'Small waterfall running over smooth rocks' }
    ],
    highlights: [
      'Reached mountain summits',
      'Explored national parks',
      'Developed navigation skills'
    ]
  },
  {
    id: 'music',
    name: 'Music Appreciation & Discovery',
    description: 'Music is my constant companion. From discovering new artists to attending concerts, music fuels my creativity, improves focus during complex problem-solving, and provides the perfect soundtrack to life.',
    icon: 'music',
    color: 'from-purple-500 to-pink-600',
    media: [
    ],
    highlights: [
      'Explored diverse genres'
    ]
  },
  {
    id: 'tv-movies',
    name: 'Cinema & Storytelling Analysis',
    description: 'Entertainment enthusiast who loves diving deep into compelling stories. From analyzing cinematography to understanding narrative structures, I appreciate the art of storytelling and its parallels to user experience design.',
    icon: 'tv',
    color: 'from-indigo-500 to-purple-600',
    media: [
    ],
    highlights: [
      'Explored various genres',
      'Analyzed storytelling techniques'
    ]
  },
  {
    id: 'automotive',
    name: 'Automotive Repair & Upgrades',
    description: "There's something uniquely satisfying about the mechanical purity of an internal combustion engine. I spend my weekends maintaining, repairing, and upgrading my car, applying the same precision I use in industrial manufacturing to my own vehicle.",
    icon: 'wrench',
    color: 'from-slate-700 to-slate-900',
    media: [
      { type: 'video', src: '/hobbies/VID20250628163928.mp4', alt: 'Straight of a racing circuit seen from the spectator lawn' }
    ],
    highlights: [
      'Engine diagnostic mastery',
      'Performance upgrades implementation',
      'Preventative maintenance specialist',
      'Suspension and brake tuning'
    ]
  }
];

export const getHobbyById = (id: string): Hobby | undefined => {
  return hobbies.find(hobby => hobby.id === id);
};

export const getRandomHobby = (): Hobby => {
  return hobbies[Math.floor(Math.random() * hobbies.length)];
};

export const getHobbiesByCategory = (category: string): Hobby[] => {
  return hobbies.filter(hobby => hobby.id.includes(category));
};
