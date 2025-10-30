import { Link } from 'react-router-dom';
import { Home as HomeIcon, Heart, Camera, User, Ship, UtensilsCrossed, Sparkles } from 'lucide-react';
import { properties } from '../data/properties';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1920&h=1080&fit=crop)',
          }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="font-playfair text-5xl md:text-7xl mb-6 leading-tight">
            Rejoignez la conciergerie haut de gamme du Sud de la France
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Nous prenons soin de votre maison comme si c'était la nôtre.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/proposer"
              className="bg-[#4FA3A5] text-white px-8 py-4 rounded-lg hover:bg-[#3d8284] transition-all hover:scale-105 text-lg font-medium"
            >
              Proposez votre maison
            </Link>
            <Link
              to="/collection"
              className="bg-white text-[#1F1F1F] px-8 py-4 rounded-lg hover:bg-gray-100 transition-all hover:scale-105 text-lg font-medium"
            >
              Découvrir nos propriétés
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F9F6F1]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#DDEEE8] rounded-full flex items-center justify-center mx-auto mb-6">
                <HomeIcon className="text-[#4FA3A5]" size={32} />
              </div>
              <h3 className="font-playfair text-2xl mb-4 text-[#1F1F1F]">Présence locale</h3>
              <p className="text-gray-600">
                Notre équipe est implantée à Cavalaire et dans tout le Golfe de Saint-Tropez.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#DDEEE8] rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-[#4FA3A5]" size={32} />
              </div>
              <h3 className="font-playfair text-2xl mb-4 text-[#1F1F1F]">Service sur mesure</h3>
              <p className="text-gray-600">
                Gestion complète : ménage, entretien, accueil, intendance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#DDEEE8] rounded-full flex items-center justify-center mx-auto mb-6">
                <Camera className="text-[#4FA3A5]" size={32} />
              </div>
              <h3 className="font-playfair text-2xl mb-4 text-[#1F1F1F]">Visibilité premium</h3>
              <p className="text-gray-600">
                Votre bien diffusé sur les meilleures plateformes, avec shooting photo professionnel.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-playfair text-4xl md:text-5xl text-center mb-4 text-[#1F1F1F]">
            Nos maisons du Sud
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Une sélection exclusive de villas et maisons du littoral varois
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {properties.map((property) => (
              <Link
                key={property.id}
                to="/collection"
                className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.nom}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full flex items-center space-x-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-semibold text-sm">{property.note}</span>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="font-playfair text-2xl mb-2 text-[#1F1F1F]">{property.nom}</h3>
                  <p className="text-[#4FA3A5] mb-4">{property.lieu}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <span>{property.personnes} personnes</span>
                    <span>•</span>
                    <span>{property.chambres} chambres</span>
                    <span>•</span>
                    <span>{property.sdb} SDB</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {property.pictos.slice(0, 2).map((picto, idx) => (
                      <span key={idx} className="text-xs bg-[#DDEEE8] text-[#4FA3A5] px-3 py-1 rounded-full">
                        {picto}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#DDEEE8]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-playfair text-4xl md:text-5xl text-center mb-4 text-[#1F1F1F]">
            Des services 5 étoiles pour vos invités
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Un accompagnement complet pour des séjours inoubliables
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#4FA3A5] rounded-full flex items-center justify-center mb-4">
                <User className="text-white" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-[#1F1F1F]">Check-in personnalisé</h3>
              <p className="text-gray-600 text-sm">Accueil chaleureux et remise des clés en main propre</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#4FA3A5] rounded-full flex items-center justify-center mb-4">
                <UtensilsCrossed className="text-white" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-[#1F1F1F]">Panier d'accueil</h3>
              <p className="text-gray-600 text-sm">Produits locaux et spécialités provençales</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#4FA3A5] rounded-full flex items-center justify-center mb-4">
                <Sparkles className="text-white" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-[#1F1F1F]">Gestion du linge</h3>
              <p className="text-gray-600 text-sm">Nettoyage et entretien impeccables</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#4FA3A5] rounded-full flex items-center justify-center mb-4">
                <Ship className="text-white" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-[#1F1F1F]">Réservation d'activités</h3>
              <p className="text-gray-600 text-sm">Bateau, restaurant, massage, chauffeur...</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
