import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';
import Seo from '../components/Seo';
import { CONTACTS, SOCIAL_LINKS } from '../constants/constants';

const CHANNELS = [
  { label: 'Email', value: CONTACTS.EMAIL, href: `mailto:${CONTACTS.EMAIL}`, Icon: FaEnvelope },
  { label: 'Phone', value: CONTACTS.PHONE, href: `tel:${CONTACTS.PHONE.replace(/\s/g, '')}`, Icon: FaPhone },
  { label: 'LinkedIn', value: 'mario-attrovio', href: SOCIAL_LINKS.LINKEDIN, Icon: FaLinkedin },
  { label: 'GitHub', value: 'marioleonardo', href: SOCIAL_LINKS.GITHUB, Icon: FaGithub },
];

const Contact = () => {
  const openEmail = (e) => {
    e.preventDefault();
    const { name, message } = Object.fromEntries(new FormData(e.currentTarget));
    const subject = encodeURIComponent(`Message from ${name}`);
    window.location.href = `mailto:${CONTACTS.EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <Seo page='Contact' />
      <h1 className='page-title'>Contact</h1>
      <ul className='grid gap-4 sm:grid-cols-2'>
        {CHANNELS.map(({ label, value, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              className='card flex items-center gap-4 hover:text-Green'>
              <Icon aria-hidden className='shrink-0 text-xl text-Green' />
              <span className='min-w-0'>
                <span className='block text-xs'>{label}</span>
                <span className='block break-words text-sm text-Snow'>{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <h2 className='section-title'>Write me a message</h2>
      <form onSubmit={openEmail} className='card space-y-5'>
        <div>
          <label htmlFor='name' className='mb-1.5 block text-sm text-Snow'>Name</label>
          <input id='name' name='name' required autoComplete='name' className='field' />
        </div>
        <div>
          <label htmlFor='message' className='mb-1.5 block text-sm text-Snow'>Message</label>
          <textarea id='message' name='message' required rows={6} className='field' />
        </div>
        <div className='flex flex-wrap items-center gap-4'>
          <button type='submit' className='button'>Open in email</button>
          <span className='text-xs'>Opens your email app with the message ready to send.</span>
        </div>
      </form>
    </>
  );
};

export default Contact;
