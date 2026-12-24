import { FaExternalLinkAlt, FaPlay } from 'react-icons/fa';
import Badge from '../Common/Badge';
import CardLayout from '../Common/CardLayout';

const PortfolioCard = ({ data }) => {
  const isVideo = data.url.includes('youtu');
  return (
    <CardLayout className='flex flex-col'>
      <h2 className='text-xl font-semibold text-Snow'>{data.projectName}</h2>
      <p className='mt-3 text-sm leading-relaxed'>{data.projectDetail}</p>
      <div className='my-5 flex flex-wrap gap-2'>
        {data.technologiesUsed.map(({ tech }) => <Badge key={tech} title={tech} />)}
      </div>
      <a
        href={data.url}
        target='_blank'
        rel='noreferrer'
        aria-label={`${isVideo ? 'Watch the demo' : 'Visit the site'}: ${data.projectName}`}
        className='button-secondary mt-auto self-start'>
        {isVideo ? <FaPlay aria-hidden /> : <FaExternalLinkAlt aria-hidden />}
        {isVideo ? 'Watch the demo' : 'Visit the site'}
      </a>
    </CardLayout>
  );
};

export default PortfolioCard;
