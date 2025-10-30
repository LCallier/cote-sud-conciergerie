import { useState } from 'react';
import { X, Users, Bed, Bath } from 'lucide-react';
import { properties, Property } from '../data/properties';

export default function Collection() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#F9F6F1]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="font-playfair text-5xl md:text-6xl mb-6 text-[#1F1F1F]">
            Les maisons Côté Sud
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez une sélection de villas et maisons du littoral varois, gérées par notre équipe locale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => setSelectedProperty(property)}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.nom}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full flex items-center space-x-1 shadow-lg">
                  <span className="text-yellow-500">⭐</span>
                  <span className="font-semibold">{property.note}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-playfair text-2xl mb-2 text-[#1F1F1F]">{property.nom}</h3>
                <p className="text-[#4FA3A5] mb-4 font-medium">{property.lieu}</p>

                <div className="flex items-center space-x-6 mb-4 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Users size={18} />
                    <span className="text-sm">{property.personnes} pers.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bed size={18} />
                    <span className="text-sm">{property.chambres} ch.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bath size={18} />
                    <span className="text-sm">{property.sdb} SDB</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {property.pictos.map((picto, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-[#DDEEE8] text-[#4FA3A5] px-3 py-1 rounded-full font-medium"
                    >
                      {picto}
                    </span>
                  ))}
                </div>

                <button className="w-full bg-[#4FA3A5] text-white py-3 rounded-lg hover:bg-[#3d8284] transition-colors font-medium">
                  Voir la fiche
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProperty && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setSelectedProperty(null)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.nom}
                className="w-full h-96 object-cover"
              />
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors shadow-lg"
              >
                <X size={24} />
              </button>
              <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-full flex items-center space-x-1 shadow-lg">
                <span className="text-yellow-500">⭐</span>
                <span className="font-semibold">{selectedProperty.note}</span>
              </div>
            </div>

            <div className="p-8">
              <h2 className="font-playfair text-4xl mb-2 text-[#1F1F1F]">{selectedProperty.nom}</h2>
              <p className="text-[#4FA3A5] text-xl mb-6 font-medium">{selectedProperty.lieu}</p>

              <div className="flex items-center space-x-8 mb-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Users size={20} />
                  <span>{selectedProperty.personnes} personnes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bed size={20} />
                  <span>{selectedProperty.chambres} chambres</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bath size={20} />
                  <span>{selectedProperty.sdb} salles de bain</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3 text-[#1F1F1F]">Équipements</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProperty.pictos.map((picto, idx) => (
                    <span
                      key={idx}
                      className="bg-[#DDEEE8] text-[#4FA3A5] px-4 py-2 rounded-full font-medium"
                    >
                      {picto}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-3 text-[#1F1F1F]">Description</h3>
                <p className="text-gray-600 leading-relaxed">{selectedProperty.description}</p>
              </div>

              <button className="w-full bg-[#4FA3A5] text-white py-4 rounded-lg hover:bg-[#3d8284] transition-colors font-medium text-lg">
                Demander une réservation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
