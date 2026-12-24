import Image from 'next/image';
import Link from 'next/link';
import { NAME, DESIGNATION, HEADLINE } from '../../constants/constants';
import portrait from '../../public/images/emoji.png';

const Banner = () => (
  <section className='flex items-center justify-between gap-8 rounded-xl bg-gradient-to-br from-DarkGray to-MidNightBlack p-6 md:p-10'>
    <div className='max-w-xl'>
      <p className='font-mono text-sm text-Green'>{DESIGNATION}</p>
      <h1 className='mt-2 text-4xl font-bold text-Snow xl:text-5xl'>Hi, I&apos;m {NAME}</h1>
      <p className='mt-4 text-base leading-relaxed md:text-lg'>{HEADLINE}</p>
      <div className='mt-6 flex flex-wrap gap-3'>
        <Link href='/portfolio' className='button'>See my work</Link>
        <Link href='/contact' className='button-secondary'>Contact me</Link>
      </div>
    </div>
    <Image src={portrait} alt='' width={208} height={220} priority className='hidden shrink-0 md:block' />
  </section>
);

export default Banner;
