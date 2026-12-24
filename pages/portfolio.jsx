import Seo from '../components/Seo';
import PortfolioCard from '../components/Portfolio/PortfolioCard';
import portfolio from '../data/portfolio';

const Portfolio = () => (
  <>
    <Seo page='Portfolio' />
    <h1 className='page-title'>Portfolio</h1>
    <div className='grid gap-4 md:grid-cols-2'>
      {portfolio.map((project) => <PortfolioCard key={project.id} data={project} />)}
    </div>
  </>
);

export default Portfolio;
