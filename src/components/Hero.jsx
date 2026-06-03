import heroImg from '../assets/hero.svg';
import { FaGithubSquare, FaLinkedin, FaFacebookSquare } from 'react-icons/fa';

const Hero = () => {
  return (
    <div className='py-24' style={{ background: '#0a0818', color: '#a5b4fc' }}>
      <div className='align-element grid md:grid-cols-2 items-center gap-8'  >
        <article>
          <h1 className='text-7xl font-bold tracking-wider'>Hi! We are MiaGo  </h1>
          <p className='mt-4 text-3xl text-slate-700 capitalize tracking-wide'>
           Front-End and Back-End Support. 
          </p>
          <p className='mt-2 text-lg text-slate-700 capitalize tracking-wide'>
          A full‑stack web development company delivering modern, scalable, and user‑friendly digital experiences for businesses worldwide.
Whether you need a portfolio, company website, e‑commerce platform, or custom web application — we build solutions that help your business grow.
          </p>
          <div className='flex gap-x-4 mt-4'>
            <a href='https://github.com/isa-mia'>
              <FaGithubSquare className='h-8 w-8 text-slate-500 hover:text-black duration-300' />
            </a>
            <a href='https://www.linkedin.com/in/md-isa-mia-268935219/'>
              <FaLinkedin className='h-8 w-8 text-slate-500 hover:text-black duration-300' />
            </a>
            <a href='https://www.facebook.com/profile.php?id=100009158824972'>
              <FaFacebookSquare  className='h-8 w-8 text-slate-500 hover:text-black duration-300' />
            </a>
          </div>
        </article>
        <article className='hidden md:block'>
          <img src={heroImg} className='h-80 lg:h-96' />
        </article>
      </div>
    </div>
  );
};
export default Hero;
