import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { FaTimes, FaUser } from 'react-icons/fa';
import Intro from './Common/Intro';
import Nav from './Common/Nav/Nav';
import Footer from './Footer';
import { NAME } from '../constants/constants';

export default function Layout({ children }) {
  const { pathname } = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const openButton = useRef(null);
  const closeButton = useRef(null);

  const closeProfile = () => {
    setProfileOpen(false);
    openButton.current?.focus();
  };

  useEffect(() => setProfileOpen(false), [pathname]);

  useEffect(() => {
    if (!profileOpen) return;
    closeButton.current?.focus();
    const onKey = (e) => e.key === 'Escape' && closeProfile();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [profileOpen]);

  return (
    <div className='app-height flex flex-col font-sans text-SilverGray lg:flex-row lg:gap-3 lg:p-3'>
      <header className='flex h-14 shrink-0 items-center justify-between bg-MidNightBlack px-4 lg:hidden'>
        <span className='font-bold text-Snow'>{NAME}</span>
        <button
          ref={openButton}
          type='button'
          aria-expanded={profileOpen}
          onClick={() => setProfileOpen(true)}
          className='flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm text-Green'>
          <FaUser aria-hidden /> Profile
        </button>
      </header>

      {profileOpen && <div onClick={closeProfile} className='fixed inset-0 z-40 bg-black/70 lg:hidden' />}

      <aside
        aria-label='Profile'
        className={`${profileOpen ? 'fixed inset-y-0 left-0 z-50 flex' : 'hidden'} w-72 shrink-0 flex-col overflow-hidden bg-DeepNightBlack lg:static lg:flex lg:rounded-xl`}>
        <button
          ref={closeButton}
          type='button'
          aria-label='Close profile'
          onClick={closeProfile}
          className='absolute right-1 top-1 flex h-11 w-11 items-center justify-center text-Snow lg:hidden'>
          <FaTimes aria-hidden />
        </button>
        <Intro />
      </aside>

      {/* The key resets the scroll position on page change */}
      <main key={pathname} tabIndex={-1} className='min-h-0 min-w-0 flex-1 overflow-y-auto bg-DeepNightBlack lg:rounded-xl'>
        <div className='mx-auto flex min-h-full max-w-6xl flex-col px-4 pt-6 md:px-8 md:pt-8'>
          <div className='flex-1'>{children}</div>
          <Footer />
        </div>
      </main>

      <Nav />
    </div>
  );
}
