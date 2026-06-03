import { nanoid } from 'nanoid';
import { FaHtml5, FaJs, FaReact, FaBootstrap, FaPython, FaDatabase } from 'react-icons/fa';

export const links = [
  { id: nanoid(), href: '#home', text: 'home' },
  { id: nanoid(), href: '#skills', text: 'skills' },
  { id: nanoid(), href: '#about', text: 'about' },
  { id: nanoid(), href: '#projects', text: 'projects' },
];

export const skills = [
  {
    id: nanoid(),
    title: 'HTML & CSS',
    icon: <FaHtml5 className='h-16 w-16 text-emerald-500' />,
    text: 'We create visually appealing, responsive, and high‑performance websites using clean and modern HTML/CSS architecture tailored to your brand.',
  },
  {
    id: nanoid(),
    title: 'Javascript',
    icon: <FaJs className='h-16 w-16 text-emerald-500' />,
    text: 'We build dynamic, interactive, and high‑performance applications using modern JavaScript frameworks and libraries.',
  },
  {
    id: nanoid(),
    title: 'React',
    icon: <FaReact className='h-16 w-16 text-emerald-500' />,
    text: 'Our team specializes in React, delivering fast, scalable, and component‑based front‑end applications for businesses of all sizes.',
  },
  {
    id: nanoid(),
    title: 'Bootstrap & Tailwind',
    icon: <FaBootstrap className='h-16 w-16 text-emerald-500' />,
    text: 'We design elegant, responsive, and professional interfaces using Bootstrap and Tailwind for rapid and consistent UI development.',
  },
  {
    id: nanoid(),
    title: 'Database',
    icon: <FaDatabase className='h-16 w-16 text-emerald-500' />,
    text: 'We develop secure and scalable database architectures to support your business operations, ensuring efficient data storage and retrieval.',
  },
  {
    id: nanoid(),
    title: 'Python',
    icon: <FaPython className='h-16 w-16 text-emerald-500' />,
    text: 'From automation tools to backend systems, we build robust Python‑based solutions tailored to your business needs.',
  },
];

export const projects = [
  {
    id: nanoid(),
    img: './img/img1.png/',
    url: 'https://preeminent-strudel-401c2e.netlify.app',
    github: 'https://github.com/isa-mia/newsgridUpdate',
    title: 'Sports Newsgrid Website',
    text: 'A fully responsive sports news platform built with HTML, CSS, and JavaScript, designed for high engagement and smooth user experience.',
  },
  {
    id: nanoid(),
    img: './img/pagination.png/',
    url: 'https://delightful-bonbon-630e68.netlify.app',
    github: 'https://github.com/isa-mia/pagination',
    title: 'Github Pagination',
    text: 'A React‑based pagination system that enhances data navigation and improves user interaction for large datasets.',
  },
  {
    id: nanoid(),
    img: './img/img5.png/',
    url: 'https://resplendent-lebkuchen-2de974.netlify.app',
    github: 'https://github.com/isa-mia/resturantWeb',
    title: 'Restaurant Website',
    text: 'A modern and visually appealing restaurant website built with HTML, CSS, and JavaScript, optimized for customer engagement.',
  },
  {
    id: nanoid(),
    img: './img/port.png/',
    url: 'https://app.netlify.com/teams/isa-mia/overview',
    github: 'https://github.com/isa-mia',
    title: 'Portfolio',
    text: 'A clean and interactive portfolio platform built using HTML, CSS, JavaScript, and React to showcase professional work.',
  },
  {
    id: nanoid(),
    img: './img/img2.png/',
    url: 'https://eclectic-starship-935619.netlify.app',
    github: 'https://github.com/isa-mia/portfolioOld',
    title: 'Portfolio Project',
    text: 'A clean and interactive portfolio platform built using HTML, CSS, JavaScript, and React to showcase professional work.',
  },
  {
    id: nanoid(),
    img: './img/test.png/',
    url: 'https://comforting-cajeta-57859b.netlify.app',
    github: 'https://github.com/isa-mia/slicslideUpdate',
    title: 'Testimonial Section',
    text: 'A simple testimonial section built with React.js, ensuring it is both dynamic and responsive to provide a seamless user experience.',
  },
  {
    id: nanoid(),
    img: './img/birth.png/',
    url: 'https://glistening-marzipan-9ecd06.netlify.app',
    github: 'https://github.com/isa-mia/birthday',
    title: 'Birthday Reminder',
    text: 'A simple Birthday Reminder built with React.js, ensuring it is both dynamic and responsive to provide a seamless user experience.',
  },
  {
    id: nanoid(),
    img: './img/quiz.png/',
    url: 'https://dainty-dusk-d78492.netlify.app',
    github: 'https://github.com/isa-mia/quiz',
    title: 'Quiz App',
    text: 'A simple Quiz App built with React.js, incorporating interactive features and intuitive design to enhance user engagement and learning.',
  },
  {
    id: nanoid(),
    img: './img/manu1.png/',
    url: 'https://coruscating-figolla-4c5ab6.netlify.app',
    github: 'https://github.com/isa-mia/Manusection',
    title: 'Food Menu Section',
    text: 'A straightforward Food Menu Section built with React.js, ensuring it is visually appealing and easy to navigate for users looking to explore dining options.',
  },
];
