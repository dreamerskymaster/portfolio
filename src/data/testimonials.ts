/**
 * LinkedIn recommendations shown on the Contact page, one entry per person.
 *
 * Quotes are the recommenders' own words. Shorten them only by cutting text
 * and marking the cut with "…"; never reword them.
 */
export interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  quotes: string[];
}

export const testimonials: Testimonial[] = [
  {
    id: 'udit-vashistha',
    name: 'Udit Vashistha',
    title: 'Assistant General Manager',
    company: 'Hero MotoCorp',
    avatar: 'UV',
    quotes: [
      'Ajith has worked with me for Digitization Scale up / Smart factory implementation in Hero Motocorp Ltd. He has in-depth understanding and interest in IOT, Manufacturing processes digitization, Maintenance Processes and Tool Engineering. He has demonstrated his ability to deliver the results as required and very minimal Intervention / follow ups are required with him, once directed, he does the things on his own. He is a good team player, quick learner, and challenger of status quo. Any organization / team would always like to have a person like him.',
      '…Ajith has great potential... grasping power ...can analyse deeply and articulate well…'
    ]
  },
  {
    id: 'mahesh-babu-valleru',
    name: 'Mahesh Babu Valleru',
    title: 'Deputy General Manager',
    company: 'Hero MotoCorp',
    avatar: 'MV',
    quotes: [
      'Ajith had joined hero MotoCorp as GET, later on seeing his enthusiasm & fast learning, i put him in Vida - Electric vehicle project from equipment installation & commissioning side under ME. Since team was new & Vida team was short on manpower, Ajith had stepped-up took additional responsibilities beyond ME to ensure Vida SOP happens on time without any delay. I highly recommend him…',
      'Ajith is Passionate and dynamic professional. With 3 years of professional experience he has a commendable knowledge on IOT and Digitization with hands on experience in mechanics of the shop… As an individual he is a continuous learner, where ever the opportunity comes, he will grab and try to learn the new things…'
    ]
  },
  {
    id: 'vivekanand-singh',
    name: 'Vivekanand Singh',
    title: 'Manufacturing Engineer',
    company: 'Hero MotoCorp',
    avatar: 'VS',
    quotes: [
      'I had the pleasure of working closely with Ajith Srikanth in Hero Motocorp, Haridwar Plant. He consistently impressed me with his exceptional professionalism, dedication and talent. He demonstrated a remarkable ability towards new learnings and initiatives, often exceeding expectations and delivering high-quality results under tight deadlines.',
      '…A good and supportive friend and excellent colleague. Dedicated to the work with a positive and helpful character towards others…'
    ]
  },
  {
    id: 'anoop-gupta',
    name: 'Anoop Gupta',
    title: 'Senior Manager',
    company: 'Hero MotoCorp',
    avatar: 'AG',
    quotes: [
      'Ajith is a very talented & hardworking person. In hero motocorp he has contributed a lot in Tool Engineering & Digitization projects. he has a good learning ability & agile. He delivers projects on time.',
      'Very hard working, well behaved person. Gives his 100% to everything he does.'
    ]
  }
];
