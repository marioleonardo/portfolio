import CardLayout from '../Common/CardLayout';

const TimelineCard = ({ title, subtitle, year, location, detail, points }) => (
  <CardLayout>
    <p className='text-xs text-Green'>{[year, location].filter(Boolean).join(' · ')}</p>
    <h3 className='mt-2 text-lg font-semibold text-Snow'>{title}</h3>
    <p className='text-sm'>{subtitle}</p>
    {detail && <p className='mt-3 text-sm leading-relaxed'>{detail}</p>}
    {points && (
      <ul className='mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed'>
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
    )}
  </CardLayout>
);

export default TimelineCard;
