import React from 'react';
import { Attraction } from '../types';
import { MapPin, Clock, Timer, BusFront } from 'lucide-react';

interface AttractionCardProps {
  attraction: Attraction;
}

const AttractionCard: React.FC<AttractionCardProps> = ({ attraction }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-100">
      <div className="relative h-48 overflow-hidden group">
        <img 
          src={attraction.imageUrl} 
          alt={attraction.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 right-2 bg-kumamon-red text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
          {attraction.category === 'sightseeing' ? '觀光' : 
           attraction.category === 'food' ? '美食' : 
           attraction.category === 'nature' ? '自然' : '購物'}
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col space-y-3">
        <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{attraction.name}</h3>
            <div className="flex items-center text-gray-500 text-sm">
            <MapPin size={14} className="mr-1" />
            <span>{attraction.location}</span>
            </div>
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-2">{attraction.description}</p>
        
        <div className="bg-gray-50 rounded-lg p-3 text-xs space-y-2 mt-auto">
            <div className="flex items-start">
                <Clock size={14} className="mr-2 text-kumamon-red shrink-0 mt-0.5" />
                <span className="text-gray-700"><span className="font-semibold">時間：</span>{attraction.openingHours}</span>
            </div>
            <div className="flex items-start">
                <Timer size={14} className="mr-2 text-kumamon-red shrink-0 mt-0.5" />
                <span className="text-gray-700"><span className="font-semibold">停留：</span>{attraction.suggestedDuration}</span>
            </div>
            <div className="flex items-start">
                <BusFront size={14} className="mr-2 text-kumamon-red shrink-0 mt-0.5" />
                <span className="text-gray-700"><span className="font-semibold">交通：</span>{attraction.access}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AttractionCard;