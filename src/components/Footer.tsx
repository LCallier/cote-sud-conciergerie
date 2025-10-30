import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1F1F1F] text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img src="/Black.svg" alt="Côté Sud" className="h-12 mb-4 brightness-0 invert" />
            <p className="text-gray-400 text-sm">
              Conciergerie haut de gamme dans le Sud de la France
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Cavalaire-sur-Mer, France</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>+33 4 94 00 00 00</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>contact@cotesud.fr</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Légal</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <a href="#" className="block hover:text-white transition-colors">Mentions légales</a>
              <a href="#" className="block hover:text-white transition-colors">Politique de confidentialité</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Côté Sud Conciergerie. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
