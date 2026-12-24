import { NAME, CONTACTS } from '../constants/constants';

const Footer = () => (
  <footer className='mt-12 flex flex-wrap justify-between gap-2 border-t border-DarkGray py-5 text-xs'>
    <span>© {NAME}</span>
    <a className='hover:text-Green' href={`mailto:${CONTACTS.EMAIL}`}>{CONTACTS.EMAIL}</a>
  </footer>
);

export default Footer;
