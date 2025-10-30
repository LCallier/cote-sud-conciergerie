import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Proposer() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    adresse: '',
    ville: '',
    chambres: '',
    services: [] as string[],
    message: '',
    accepte: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.accepte) {
      alert('Veuillez accepter les mentions légales');
      return;
    }

    const subject = encodeURIComponent('Nouvelle proposition de bien - ' + formData.ville);
    const body = encodeURIComponent(`
Nom: ${formData.nom}
Email: ${formData.email}
Téléphone: ${formData.telephone}
Adresse: ${formData.adresse}
Ville: ${formData.ville}
Nombre de chambres: ${formData.chambres}
Services souhaités: ${formData.services.join(', ')}

Message:
${formData.message}
    `);

    window.location.href = `mailto:contact@cotesud.fake?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-[#F9F6F1] flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="bg-white rounded-2xl p-12 shadow-lg">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-green-600" size={40} />
            </div>
            <h2 className="font-playfair text-3xl mb-4 text-[#1F1F1F]">Merci pour votre demande</h2>
            <p className="text-gray-600 text-lg mb-8">
              Nous avons bien reçu votre proposition. Notre équipe vous recontactera sous 48h pour discuter de votre projet.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-[#4FA3A5] text-white px-8 py-3 rounded-lg hover:bg-[#3d8284] transition-colors font-medium"
            >
              Envoyer une nouvelle demande
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#F9F6F1]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-5xl md:text-6xl mb-6 text-[#1F1F1F]">
            Confiez-nous la gestion de votre maison
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Vous possédez une villa ou une maison dans le Sud ? Rejoignez notre collection exclusive et profitez d'un accompagnement complet et transparent.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  required
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4FA3A5] focus:border-transparent outline-none transition"
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4FA3A5] focus:border-transparent outline-none transition"
                  placeholder="jean.dupont@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone *
              </label>
              <input
                type="tel"
                required
                value={formData.telephone}
                onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4FA3A5] focus:border-transparent outline-none transition"
                placeholder="+33 6 00 00 00 00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse du bien *
              </label>
              <input
                type="text"
                required
                value={formData.adresse}
                onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4FA3A5] focus:border-transparent outline-none transition"
                placeholder="123 Chemin des Oliviers"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ville *
                </label>
                <input
                  type="text"
                  required
                  value={formData.ville}
                  onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4FA3A5] focus:border-transparent outline-none transition"
                  placeholder="Cavalaire-sur-Mer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de chambres *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.chambres}
                  onChange={(e) => setFormData({ ...formData, chambres: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4FA3A5] focus:border-transparent outline-none transition"
                  placeholder="4"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Services souhaités
              </label>
              <div className="grid md:grid-cols-2 gap-3">
                {['Ménage', 'Accueil', 'Entretien', 'Location saisonnière'].map((service) => (
                  <label
                    key={service}
                    className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-[#DDEEE8] transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={formData.services.includes(service)}
                      onChange={() => handleServiceToggle(service)}
                      className="w-5 h-5 text-[#4FA3A5] rounded focus:ring-[#4FA3A5]"
                    />
                    <span className="text-gray-700">{service}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4FA3A5] focus:border-transparent outline-none transition resize-none"
                placeholder="Parlez-nous de votre bien et de vos attentes..."
              />
            </div>

            <div>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={formData.accepte}
                  onChange={(e) => setFormData({ ...formData, accepte: e.target.checked })}
                  className="w-5 h-5 text-[#4FA3A5] rounded focus:ring-[#4FA3A5] mt-0.5"
                />
                <span className="text-sm text-gray-600">
                  J'accepte les mentions légales et autorise Côté Sud Conciergerie à me recontacter concernant ma demande *
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#4FA3A5] text-white py-4 rounded-lg hover:bg-[#3d8284] transition-all hover:scale-105 font-medium text-lg"
            >
              Envoyer ma demande
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
