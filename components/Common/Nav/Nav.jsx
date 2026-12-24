import Link from 'next/link';
import { useRouter } from 'next/router';
import { FaBriefcase, FaEnvelope, FaHome, FaLaptopCode } from 'react-icons/fa';

const LINKS = [
  { href: '/', label: 'Home', Icon: FaHome },
  { href: '/portfolio', label: 'Portfolio', Icon: FaLaptopCode },
  { href: '/background', label: 'Background', Icon: FaBriefcase },
  { href: '/contact', label: 'Contact', Icon: FaEnvelope },
];

const Nav = () => {
  const { pathname } = useRouter();
  return (
    <nav
      aria-label='Main'
      className='safe-bottom flex shrink-0 border-t border-DarkGray bg-MidNightBlack lg:w-24 lg:flex-col lg:justify-center lg:gap-3 lg:rounded-xl lg:border-0 lg:bg-DeepNightBlack lg:px-2'>
      {LINKS.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-xs transition-colors lg:flex-none lg:rounded-xl lg:py-3 ${
              active ? 'font-semibold text-Green lg:bg-Green/10' : 'text-SilverGray hover:text-Snow lg:hover:bg-DarkGray'
            }`}>
            <Icon aria-hidden className='text-xl' />
            {label}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
