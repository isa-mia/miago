import { FaGithubSquare, FaLinkedin, FaFacebookSquare, FaHeart } from 'react-icons/fa';
import { links } from '../data';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#0a0818', color: '#a5b4fc' }}>
      <div className='overflow-hidden leading-none'>
        <svg
          viewBox='0 0 1440 48'
          xmlns='http://www.w3.org/2000/svg'
          className='w-full block'
          style={{ fill: '#1e1b4b' }}
        >
          <path d='M0,48 C360,0 1080,0 1440,48 L1440,0 L0,0 Z' />
        </svg>
      </div>

      <div className='align-element py-12'>
        <div className='grid md:grid-cols-3 gap-10 pb-10' style={{ borderBottom: '1px solid rgba(165,180,252,0.15)' }}>
          <div>
            <h2 className='text-2xl font-bold'>
              <span style={{ color: '#a78bfa' }}>Mia</span>
              <span className='text-white'>Go</span>
            </h2>
            <p className='mt-3 text-sm leading-relaxed max-w-xs' style={{ color: '#6366f1' }}>
              Share your vision with us, and we will bring it to life through innovative web solutions that drive your business forward.
            </p>
          </div>

          <div>
            <h3 className='font-semibold tracking-wide mb-4 text-sm uppercase' style={{ color: '#e0e7ff' }}>
              Navigation
            </h3>
            <ul className='flex flex-col gap-2'>
              {links.map((link) => {
                const { id, href, text } = link;
                return (
                  <li key={id}>
                    <a
                      href={href}
                      className='text-sm capitalize transition-colors duration-200'
                      style={{ color: '#818cf8' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'}
                      onMouseLeave={e => e.currentTarget.style.color = '#818cf8'}
                    >
                      {text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className='font-semibold tracking-wide mb-4 text-sm uppercase' style={{ color: '#e0e7ff' }}>
              Connect
            </h3>
            <div className='flex gap-4 mb-4'>
              <a href='https://github.com/isa-mia' aria-label='GitHub'>
                <FaGithubSquare className='h-7 w-7 transition-colors duration-200' style={{ color: '#818cf8' }} onMouseEnter={e => e.currentTarget.style.color = '#ffffff'} onMouseLeave={e => e.currentTarget.style.color = '#818cf8'} />
              </a>
              <a href='https://www.linkedin.com/in/md-isa-mia-268935219/' aria-label='LinkedIn'>
                <FaLinkedin className='h-7 w-7 transition-colors duration-200' style={{ color: '#818cf8' }} onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'} onMouseLeave={e => e.currentTarget.style.color = '#818cf8'} />
              </a>
              <a href='https://www.facebook.com/profile.php?id=100009158824972' aria-label='Facebook'>
                <FaFacebookSquare className='h-7 w-7 transition-colors duration-200' style={{ color: '#818cf8' }} onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'} onMouseLeave={e => e.currentTarget.style.color = '#818cf8'} />
              </a>
            </div>
            <p className='text-sm' style={{ color: '#6366f1' }}>
              Based in Japan 🇯🇵
              <br />
              Open to remote worldwide
            </p>
          </div>
        </div>

        <div className='pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm' style={{ color: '#4f46e5' }}>
          <p>&copy; {year} Md Isa Mia &mdash; All rights reserved.</p>
          <p className='flex items-center gap-1.5'>
            Stay with <FaHeart className='h-3.5 w-3.5' style={{ color: '#a78bfa' }} /> MiaGo
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
