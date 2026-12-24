import { CONTACTS } from '../../../constants/constants';

const Contact = () => (
  <div className='space-y-3 pt-6 text-sm'>
    <div>
      <p className='font-bold text-Snow'>Email</p>
      <a className='hover:text-Green' href={`mailto:${CONTACTS.EMAIL}`}>{CONTACTS.EMAIL}</a>
    </div>
    <div>
      <p className='font-bold text-Snow'>Phone</p>
      <a className='hover:text-Green' href={`tel:${CONTACTS.PHONE.replace(/\s/g, '')}`}>{CONTACTS.PHONE}</a>
    </div>
  </div>
);

export default Contact;
