import Badge from '../Badge';
import { TECH_STACK } from '../../../constants/constants';

const Tools = () => (
  <div className='pt-6'>
    <p className='mb-3 text-sm font-bold text-Snow'>Tools</p>
    <div className='flex flex-wrap gap-2'>
      {TECH_STACK.map((item) => <Badge key={item} title={item} />)}
    </div>
  </div>
);

export default Tools;
