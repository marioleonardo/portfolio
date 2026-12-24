import { DETAILS } from '../../../constants/constants';

const Location = () => (
  <dl className='space-y-2 pt-6 text-sm'>
    {Object.entries(DETAILS).map(([key, value]) => (
      <div key={key} className='flex justify-between gap-4'>
        <dt className='font-bold text-Snow'>{key}</dt>
        <dd className='text-right'>{value}</dd>
      </div>
    ))}
  </dl>
);

export default Location;
