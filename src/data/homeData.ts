import { ASSETS } from './assets';

export const PROOF_ITEMS = [
  'The cycle of staining ends here',
  'The dental gum that actually cleans',
  'Shaped by dental expertise',
  'Tested on real human teeth',
  'Safe for everyday use',
  '85% of 50 surveyed dentists interested',
];

export const BENEFITS = [
  {
    num: '01',
    title: 'Protect before the sip',
    text: 'Helps guard enamel against new tea and coffee stains.',
    img: ASSETS.benefitProtect,
    alt: 'StainX tin beside a cup of coffee, a pellet held above',
  },
  {
    num: '02',
    title: 'Fresh breath',
    text: 'Cool peppermint that keeps up with your day.',
    img: ASSETS.benefitMint,
    alt: 'Fresh mint leaves and white gum pellets',
  },
  {
    num: '03',
    title: 'Removes existing stains',
    text: 'Helps lift surface stains left by tea and coffee as you chew.',
    img: ASSETS.benefitSmile,
    alt: 'Woman with a natural smile beside a cup of coffee',
  },
  {
    num: '04',
    title: 'Protects enamel & balances oral pH',
    text: 'Helps guard enamel and keep your mouth’s pH balanced between cups.',
    img: ASSETS.benefitPh,
    alt: 'Illustration of protected enamel under a balanced scale',
  },
];

export const TIMELINE_MOMENTS = [
  {
    time: '7:00 AM',
    title: 'Morning chai',
    text: 'The first cup of the day.',
    img: ASSETS.timelineChai,
    alt: 'Hand holding a cup of chai by a sunny window',
  },
  {
    time: '11:00 AM',
    title: 'Office coffee',
    text: 'The one that gets you through.',
    img: ASSETS.timelineCoffee,
    alt: 'Coffee at a desk with a laptop',
  },
  {
    time: '2:00 PM',
    title: 'Lunch and tea',
    text: 'Curries, sauces and another cup.',
    img: ASSETS.timelineLunch,
    alt: 'Lunch spread with a cup of tea',
  },
  {
    time: '5:00 PM',
    title: 'Evening chai',
    text: 'The break you never skip.',
    img: ASSETS.timelineEvening,
    alt: 'Two friends sharing tea outdoors',
  },
];

export const HOW_STEPS = [
  {
    img: ASSETS.stepChew,
    alt: 'Hand taking a pellet from the StainX tin with chai behind',
    title: 'Chew before you sip.',
    text: 'Pop one pellet just before your tea or coffee.',
  },
  {
    img: ASSETS.stepLayer,
    alt: 'Illustration of a thin protective layer over enamel',
    title: 'A light layer forms.',
    text: 'As you chew, a light protective layer forms on your enamel.',
  },
  {
    img: ASSETS.stepBarrier,
    alt: 'Illustration of stain particles held back at the protective layer',
    title: 'Stains get held back.',
    text: 'Colour compounds from tea and coffee meet the layer first, so fewer of them settle on your teeth.',
  },
  {
    img: ASSETS.stepSip,
    alt: 'Woman enjoying chai with a friend at a cafe',
    title: 'Sip freely.',
    text: 'Keep the chai, keep the coffee. Fresh peppermint breath comes along too.',
  },
];

export const ROUTINE_MOMENTS = [
  {
    time: 'AFTER BREAKFAST',
    title: 'Before the morning chai',
    img: ASSETS.routineBreakfast,
    alt: 'Woman at breakfast with chai and the StainX tin',
  },
  {
    time: 'BEFORE A MEETING',
    title: 'Coffee, then camera on',
    img: ASSETS.routineMeeting,
    alt: 'Man at a laptop with coffee and the StainX tin',
  },
  {
    time: 'AFTER LUNCH',
    title: 'Tea with the team',
    img: ASSETS.routineLunch,
    alt: 'Colleagues laughing over lunch',
  },
  {
    time: 'BEFORE GOING OUT',
    title: 'One pellet, then go',
    img: ASSETS.routineGoingOut,
    alt: 'Woman taking a pellet from the StainX tin',
  },
  {
    time: 'AFTER DINNER',
    title: 'Family chai time',
    img: ASSETS.routineDinner,
    alt: 'Family sharing tea on the sofa',
  },
];

export const COMPARE_HEADS = [
  { name: 'StainX', img: ASSETS.compareStainX },
  { name: 'Regular gum', img: ASSETS.compareRegularGum },
  { name: 'Mints', img: ASSETS.compareMints },
  { name: 'Whitening toothpaste', img: ASSETS.compareToothpaste },
  { name: 'Whitening strips', img: ASSETS.compareStrips },
  { name: 'Mouthwash', img: ASSETS.compareMouthwash },
];

export const COMPARE_ROWS: Array<{ label: string; cells: Array<boolean | string> }> = [
  {
    label: 'When it works',
    cells: [
      'Before the sip',
      'Masks for a moment',
      'Masks for a moment',
      'Cleans after',
      'Corrects after',
      'Rinses after',
    ],
  },
  {
    label: 'Helps protect against new stains',
    cells: [true, false, false, false, false, false],
  },
  {
    label: 'Removes existing surface stains',
    cells: [true, false, false, true, true, false],
  },
  {
    label: 'Freshens breath',
    cells: [true, true, true, true, false, true],
  },
  {
    label: 'Use anywhere, no water or sink',
    cells: [true, true, true, false, false, false],
  },
];

export const TIN_VIEWS = [
  { img: ASSETS.tinClosed, label: 'Closed tin, front view' },
  { img: ASSETS.tinOpen, label: 'Open tin with pellets' },
  { img: ASSETS.tinAngle, label: 'Tin at an angle' },
];

export const PARTNER_LOGOS = [
  { img: ASSETS.logoYrc, alt: 'Yenepoya Research Centre' },
  { img: ASSETS.logoYti, alt: 'Yenepoya Technology Incubator' },
  { img: ASSETS.logoBbc, alt: 'Bangalore Bioinnovation Centre' },
  { img: ASSETS.logoStartupIndia, alt: 'Startup India' },
  { img: ASSETS.logoElevate, alt: 'ELEVATE 2026 Winner' },
];

export const FAQ_CATEGORIES = [
  {
    name: 'The gum',
    items: [
      {
        q: 'What does StainX actually do?',
        a: 'As you chew, StainX helps protect your enamel against new tea and coffee stains, helps lift existing surface stains and keeps your breath fresh. It also helps keep your mouth’s pH balanced between cups.',
      },
      {
        q: 'How is it different from brushing?',
        a: 'Brushing cleans your teeth in the morning and at night. In between, your teeth face every cup of tea or coffee on their own. StainX fills that gap: chew a piece just before you sip, so your enamel is protected before the stain-causing drink arrives.',
      },
      {
        q: 'Can I still use my regular toothpaste?',
        a: 'Yes. Keep brushing twice a day with your usual toothpaste. StainX works alongside your routine, not instead of it.',
      },
      {
        q: 'How often should I chew StainX?',
        a: 'Whenever you want to protect your teeth: just before tea, coffee or any food or drink that tends to stain.',
      },
      {
        q: 'Does it whiten my teeth?',
        a: 'Yes. In our studies, StainX removed existing surface stains from tea and coffee, and it helps protect against new ones.',
      },
      {
        q: 'What does it taste like?',
        a: 'Cool, clean peppermint.',
      },
    ],
  },
  {
    name: 'Safety',
    items: [
      {
        q: 'Is StainX safe to chew every day?',
        a: 'Yes. StainX is made to be chewed every day, just before your tea or coffee.',
      },
      {
        q: 'Is StainX sugar-free?',
        a: 'Yes. Our patented formula is sugar-free and non-GMO, and made to be safe for everyday use.',
      },
      {
        q: 'Is it a medicine?',
        a: 'No. StainX is a preventive oral-care gum. It is not a medicine and not a smoking-cessation aid.',
      },
      {
        q: 'I have a dental or medical condition. Can I use it?',
        a: 'Please check with your dentist or doctor first.',
      },
    ],
  },
  {
    name: 'Launch',
    items: [
      {
        q: 'When can I get StainX?',
        a: 'We are getting ready to launch. Sign up for launch updates at the bottom of this page and we will let you know first.',
      },
      {
        q: 'Which flavours are there?',
        a: 'Peppermint, in a pocket tin.',
      },
      {
        q: 'Will StainX be affordable?',
        a: 'Yes, that is the plan. StainX is designed as a small everyday habit, priced to fit everyday budgets. We will share prices at launch.',
      },
    ],
  },
];
