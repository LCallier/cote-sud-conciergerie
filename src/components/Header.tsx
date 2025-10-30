import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#F9F6F1] shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src="/Black.svg" alt="Côté Sud" className="h-12" />
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              isActive('/') ? 'text-[#4FA3A5]' : 'text-[#1F1F1F] hover:text-[#4FA3A5]'
            }`}
          >
            Accueil
          </Link>
          <Link
            to="/collection"
            className={`text-sm font-medium transition-colors ${
              isActive('/collection') ? 'text-[#4FA3A5]' : 'text-[#1F1F1F] hover:text-[#4FA3A5]'
            }`}
          >
            Nos propriétés
          </Link>
          <Link
            to="/proposer"
            className="bg-[#4FA3A5] text-white px-6 py-2 rounded-lg hover:bg-[#3d8284] transition-colors text-sm font-medium"
          >
            Proposer votre bien
          </Link>
        </nav>
      </div>
    </header>
  );
}
