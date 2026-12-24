import Seo from '../components/Seo';
import CardLayout from '../components/Common/CardLayout';
import TimelineCard from '../components/Background/TimelineCard';
import { certifications, education, experience } from '../data/background';

const Background = () => (
  <>
    <Seo page='Background' />
    <h1 className='page-title'>Background</h1>
    <div className='grid gap-x-8 md:grid-cols-2'>
      <section>
        <h2 className='section-title !mt-0'>Experience</h2>
        <div className='space-y-4'>
          {experience.map((job) => <TimelineCard key={job.title} subtitle={job.role} {...job} />)}
        </div>
      </section>
      <div>
        <section>
          <h2 className='section-title md:!mt-0'>Education</h2>
          <div className='space-y-4'>
            {education.map((school) => <TimelineCard key={school.degree} subtitle={school.degree} {...school} />)}
          </div>
        </section>
        <section>
          <h2 className='section-title'>Certifications</h2>
          <CardLayout>
            <ul className='list-disc space-y-2 pl-4 text-sm'>
              {certifications.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </CardLayout>
        </section>
      </div>
    </div>
  </>
);

export default Background;
