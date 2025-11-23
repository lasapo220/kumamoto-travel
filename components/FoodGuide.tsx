import React from 'react';
import { FoodSpot } from '../types';
import { MapPin, Utensils, Clock, DollarSign } from 'lucide-react';

interface FoodGuideProps {
  foods: FoodSpot[];
}

const FoodGuide: React.FC<FoodGuideProps> = ({ foods }) => {
  return (
    <div className="space-y-12">
      <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
            <Utensils className="mr-2 text-orange-500" /> 熊本美食地圖
        </h2>
        <p className="text-gray-600">
            來到火之國熊本，絕對不能錯過這四樣在地靈魂美食！我們為您精選了最道地的餐廳資訊。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {foods.map((food) => (
          <div key={food.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 flex flex-col">
            <div className="h-48 relative">
                <img src={food.imageUrl} alt={food.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">{food.name}</h3>
                </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">{food.description}</p>
              
              <h4 className="font-bold text-gray-800 mb-4 flex items-center text-sm uppercase tracking-wide">
                <MapPin size={16} className="mr-1 text-kumamon-red" /> 推薦名店
              </h4>
              
              <div className="space-y-4 mt-auto">
                {food.recommendedRestaurants.map((restaurant, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-orange-200 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-900">{restaurant.name}</h5>
                        <span className="text-xs font-medium bg-white px-2 py-1 rounded border border-gray-200 text-gray-500">
                            {restaurant.location}
                        </span>
                    </div>
                    <div className="space-y-1 text-xs text-gray-600">
                        <div className="flex items-center text-orange-600 font-medium">
                            <Utensils size={12} className="mr-1" /> 必點: {restaurant.specialty}
                        </div>
                        <div className="flex items-center">
                            <DollarSign size={12} className="mr-1" /> {restaurant.priceRange}
                        </div>
                        <div className="flex items-center">
                            <Clock size={12} className="mr-1" /> {restaurant.hours}
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodGuide;