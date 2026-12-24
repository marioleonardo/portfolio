import Image from 'next/image';
import { FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import Contact from './Contact';
import Location from './Location';
import Tools from './Tools';
import { NAME, DESIGNATION, SOCIAL_LINKS } from '../../../constants/constants';
import profile from '../../../public/images/mario.jpg';

const Intro = () => (
  <>
    <div className='flex flex-col items-center gap-3 bg-MidNightBlack px-4 py-6 text-center'>
      <Image className='h-24 w-24 rounded-full' src={profile} width={96} height={96} alt={NAME} priority />
      <div>
        <p className='font-bold text-Snow'>{NAME}</p>
        <p className='mt-1 text-sm'>{DESIGNATION}</p>
      </div>
    </div>

    <div className='flex-1 space-y-6 divide-y divide-SlateGray overflow-y-auto px-5 pb-6'>
      <Location />
      <Tools />
      <Contact />
      <div className='pt-6'>
        <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/mario_attrovio-resume.pdf`} target='_blank' rel='noreferrer' className='button-secondary w-full'>
          <FaDownload aria-hidden /> Download resume
        </a>
      </div>
    </div>

    <div className='flex justify-center gap-2 bg-MidNightBlack text-xl text-Snow'>
      <a href={SOCIAL_LINKS.GITHUB} target='_blank' rel='noreferrer' aria-label='GitHub' className='p-3 hover:text-Green'>
        <FaGithub aria-hidden />
      </a>
      <a href={SOCIAL_LINKS.LINKEDIN} target='_blank' rel='noreferrer' aria-label='LinkedIn' className='p-3 hover:text-Green'>
        <FaLinkedin aria-hidden />
      </a>
    </div>
  </>
);

export default Intro;
