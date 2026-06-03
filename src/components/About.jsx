import aboutSvg from '../assets/about.svg';
import SectionTitle from './SectionTitle';
const About = () => {
  return (
    <section className='py-20' id='about'style={{ background: '#0a0818', color: '#a5b4fc' }} >
      <div className='align-element grid md:grid-cols-2 items-center gap-16'>
        <img src={aboutSvg} className='w-full h-64' />
        <article>
          <SectionTitle text='About Us' />
          <p className='text-slate-600 mt-8 leading-loose'>
          MiaGo is a Japan‑based full‑stack development company specializing in modern web technologies.
We provide end‑to‑end digital solutions including:

Website design & development

Custom web applications

Business automation tools

Database systems

UI/UX optimization

Our team is committed to delivering clean, efficient, and scalable solutions that help businesses establish a strong online presence.
We combine technical expertise with a passion for innovation to bring your ideas to life.
          </p>
        </article>
      </div>
    </section>
  );
};
export default About;
