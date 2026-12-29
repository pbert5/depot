import { ArrowUpRight, Boxes, Swords, Shield } from 'lucide-react';
import { Link } from '@/lib/navigation';
import { SectionHeader } from '@/components/ui';

const shortcuts = [
  { label: 'Factions', to: '/factions', description: 'Rules & datasheets', Icon: Shield },
  { label: 'Rosters', to: '/rosters', description: 'Build army lists', Icon: Swords },
  { label: 'Collections', to: '/collections', description: 'Track your models', Icon: Boxes }
];

const QuickAccess = () => (
  <section className="home-section">
    <SectionHeader title="Quick access" />
    <div className="home-shortcuts">
      {shortcuts.map(({ label, to, description, Icon }) => (
        <Link key={to} to={to} className="surface-card home-shortcut focus-ring-primary">
          <span className="shortcut-symbol">
            <Icon size={23} />
          </span>
          <div>
            <h3>{label}</h3>
            <p>{description}</p>
          </div>
          <ArrowUpRight size={18} className="shortcut-arrow" />
        </Link>
      ))}
    </div>
  </section>
);

export default QuickAccess;
