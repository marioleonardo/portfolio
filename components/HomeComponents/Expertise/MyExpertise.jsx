import CardLayout from '../../Common/CardLayout';
import expertise from '../../../data/expertise';

const MyExpertise = () => (
  <section>
    <h2 className='section-title'>My expertise</h2>
    <div className='grid gap-4 md:grid-cols-2'>
      {expertise.map(({ id, title, desc }) => (
        <CardLayout key={id}>
          <h3 className='font-semibold text-Snow'>{title}</h3>
          <p className='mt-2 text-sm leading-relaxed'>{desc}</p>
        </CardLayout>
      ))}
    </div>
  </section>
);

export default MyExpertise;
