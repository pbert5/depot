import { ArrowRight, BookOpen } from 'lucide-react';
import { useSettingsContext } from '@/contexts/settings/context';
import { Link } from '@/lib/navigation';
import { getImageUrl } from '@/utils/paths';

const Hero = () => {
  const { settings } = useSettingsContext();
  const banner = settings.appearance?.banner;
  return (
    <section className="home-hero" data-testid="home-hero">
      {banner !== 'solid' && (
        <img
          src={getImageUrl(banner === 'classic' ? 'depot-hero.jpg' : 'depot-sentinel.webp')}
          alt=""
        />
      )}
      <div className="hero-copy">
        <span className="edition-label">11th edition</span>
        <h2>Welcome to depot</h2>
        <p>Your offline Warhammer 40,000 companion.</p>
        <Link to="/factions" className="hero-action focus-ring-primary" data-testid="browse-rules">
          <BookOpen size={18} /> Browse rules <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
};

export default Hero;
