import { Link } from '@/lib/navigation';
import Logo from './index';
export const Brand = () => (
  <Link to="/" className="depot-brand focus-ring-primary">
    <span aria-hidden="true">
      <Logo />
    </span>
    depot
  </Link>
);
