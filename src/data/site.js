/*
  Everything the site says lives in this file.
  To add a project: copy an entry in `projects`, change the text, and pick a
  `layout` (see components/Work.jsx) and an `art` (see art/index.js).

  Anything wrapped in todo() shows on the page as a dashed placeholder.
  Replace todo('...') with the real value and the dashed style disappears.
*/
export const todo = (label) => ({ placeholder: true, label });

export const person = {
  name: 'Tracy-Phyron Jinor',
  email: 'jinorphiron@gmail.com',
  academicEmail: 'tracy.jinor@ashesi.edu.gh',
  linkedin: 'https://www.linkedin.com/in/tracy-phyron-jinor',
  github: 'https://github.com/Phyron-gif',
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  line: ['Curiosity drives what I create.', 'Technology gives it form.'],
  intro:
    "I'm Tracy-Phyron Jinor, a Computer Science student exploring Artificial Intelligence, Software Engineering and UI/UX Design. I enjoy turning ideas into useful digital experiences and exploring how technology can solve real problems.",
};

/* The three interests. Each one is also a way of drawing the TP monogram. */
export const interests = [
  {
    id: 'points',
    short: 'AI and ML',
    title: 'Artificial Intelligence and Machine Learning',
    text: 'Exploring how a system can learn a pattern from examples, and checking honestly how well it did.',
  },
  {
    id: 'code',
    short: 'Software',
    title: 'Software Engineering',
    text: 'Building the working thing, from the layout someone sees to the database behind it.',
  },
  {
    id: 'curves',
    short: 'Design',
    title: 'UI/UX and Digital Product Design',
    text: 'Shaping how a product looks, reads and responds, so that it makes sense to the person using it.',
  },
];

export const about = {
  title: 'I like knowing how things work, and who they work for.',
  paragraphs: [
    'I study Computer Science at Ashesi University in Ghana, supported by the Mastercard Foundation Scholarship.',
    'I am early in my career and I learn by making: a model, an interface, a platform with a team. I start with the problem, then choose the technology.',
  ],
  facts: [
    ['Degree', 'BSc Computer Science'],
    ['University', 'Ashesi University, Ghana'],
    ['Scholarship', 'Mastercard Foundation'],
    ['Graduating', '2028 (expected)'],
  ],
};

/* status: 'Completed' | 'Prototype' | 'In Progress' */
export const projects = [
  {
    id: 'reloop',
    name: 'ReLoop',
    layout: 'lead',
    art: 'loop',
    status: 'Completed',
    summary: 'A circular plastics platform, built by a team that I led.',
    role: 'Team Lead',
    contribution: 'Sign-up and login, profiles, layouts and navigation, the community feed and deployment.',
    tech: ['Laravel', 'React', 'MySQL'],
    link: { label: 'View on GitHub', href: 'https://github.com/Phyron-gif/RELOOP_APP' },
  },
  {
    id: 'cassava',
    name: 'Cassava Leaf Disease Detector',
    layout: 'number',
    art: 'leaf',
    status: 'Completed',
    statusNote: 'Experimental',
    summary: 'A convolutional neural network that sorts cassava leaf images into five categories.',
    role: 'Team member',
    contribution: 'Built in a team of three.',
    tech: ['Python', 'CNN', 'PyTorch'],
    link: { label: 'View on GitHub', href: 'https://github.com/Phyron-gif/cassava-disease-detector' },
  },
  {
    id: 'stitch',
    name: 'Stitch Connect',
    layout: 'panel',
    art: 'pattern',
    status: 'Prototype',
    summary: 'Interface design for a fashion application.',
    role: 'UI/UX Designer',
    contribution: 'Hired to work on the design. The product belongs to its owner.',
    tech: ['Figma'],
    link: {
      label: 'Open the prototype',
      href: 'https://www.figma.com/make/SzRMaMu6fArAZtdgWGtypy/Build-Stitch-Connect-Fashion-App?p=f&t=nsg2k64TKGKmvqWv-0&fullscreen=1',
    },
  },
  {
    id: 'breathesafe',
    name: 'BreatheSafe',
    layout: 'half',
    art: 'breath',
    status: 'In Progress',
    statusNote: 'Working prototype',
    summary:
      "A web prototype designed mainly for people with asthma. It follows temperature and air quality in cities in Ghana, keeps a log of possible triggers, and sends an alert when conditions pass the limits a person has set. It could later extend to other conditions.",
    role: 'Developer',
    contribution: 'The interface, the alerts and the trigger reports.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Open-Meteo API'],
    link: { label: 'View on GitHub', href: 'https://github.com/Phyron-gif/Synthesis_project' },
  },
  {
    id: 'watervoice',
    name: 'WaterVoice',
    layout: 'half',
    art: 'ripple',
    status: 'Prototype',
    summary:
      'A project for reporting unsafe water conditions, designed around accessible, mobile-first reporting.',
    role: 'Personal project',
    tech: ['Figma'],
    link: {
      label: 'Open the prototype',
      href: 'https://www.figma.com/make/qnAL7YsZ4gCokakXGuwdCK/Refine-WaterVoice-Community-App?t=trAGV46xwj9LbOre-20&fullscreen=1',
    },
  },
];

/* `link` is optional here. */
export const otherWork = [
  {
    name: 'Age, Education and Well-Being in the United Kingdom',
    text: 'An independent quantitative study of how age, happiness, education level and self-rated health relate, using European Social Survey data.',
    tag: 'R, September to December 2025',
  },
  {
    name: 'Solar Potential Calculator',
    text: 'An object-oriented tool that estimates the solar energy potential of a rooftop. I designed the main classes and the system structure.',
    tag: 'OOP, September to December 2025',
  },
];

export const jobs = [
  {
    org: 'Palaver Institute, IT Department',
    title: 'Frontend Developer Intern',
    dates: ['January', 'May 2026'],
    text: "Contributed to updating the organisation's website frontend using React, working independently with guidance from a supervisor.",
  },
  {
    org: 'Closet Heritage, fashion app',
    title: 'Launch Strategy and Content',
    dates: ['April', 'May 2026'],
    text: 'Developed launch strategies for a virtual wardrobe app and created graphics for its pre-launch preparations.',
  },
];

export const otherExperience = [
  { role: 'Team Lead', where: 'ReLoop', text: 'Led the team while building sign-up, profiles, layouts, the community feed and deployment.' },
  { role: 'UI/UX Designer', where: 'Stitch Connect', text: 'Hired to design the interface of a fashion application in Figma.' },
  { role: 'Introduction to Artificial Intelligence', where: 'Ashesi University, since May 2026', text: 'Implemented and compared BFS, DFS and A* search, and completed Python labs on supervised learning, model evaluation and data preprocessing.' },
];

/* Each group is a column: [name, detail, dates] */
export const background = [
  ['Education', [
    ['Ashesi University', 'BSc Computer Science', 'Expected 2028'],
    ['African Science Academy, Tema', 'CIE Advanced Level', 'August 2023 to June 2024'],
    ['Government High School Limbe, Cameroon', 'GCE Advanced Level', 'September 2021 to June 2023'],
  ]],
  ['Scholarships', [
    ['Mastercard Foundation Scholars Program', 'Ashesi University', 'Since January 2025'],
    ['African Gifted Foundation Scholarship', 'African Science Academy', 'August 2023 to June 2024'],
  ]],
  ['Activities', [
    ['UNESCO MIL Youth Hackathon 2025', '', 'September to October 2025'],
    ['Regional Maritime University Beach Cleanup', 'Collected plastic waste along the seashore', 'July to August 2025'],
  ]],
];

export const skills = [
  ['Programming', ['Python', 'Java', 'JavaScript', 'PHP', 'R']],
  ['Frontend and backend', ['React', 'HTML', 'CSS', 'Laravel', 'MySQL']],
  ['AI and data science', ['PyTorch', 'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib']],
  ['Design and analysis', ['Figma', 'UI/UX design', 'Statistical analysis', 'Hypothesis testing', 'Data preprocessing', 'Model evaluation']],
];

export const contact = {
  title: ['Bring me a problem', 'worth being curious about.'],
  text: 'I would like to hear about internships, scholarships, research and projects that need an extra pair of hands.',
};
