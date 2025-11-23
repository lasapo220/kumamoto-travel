import React, { useState } from 'react';
import { ItineraryRequest } from '../types';
import { Calendar, Users, Heart, Loader2 } from 'lucide-react';

interface ItineraryFormProps {
  onSubmit: (data: ItineraryRequest) => void;
  isLoading: boolean;
}

const INTEREST_OPTIONS = ['歷史文化', '自然風景', '美食巡禮', '購物血拼', '溫泉放鬆', '親子同樂', '動漫朝聖'];

const ItineraryForm: React.FC<ItineraryFormProps> = ({ onSubmit, isLoading }) => {
  const [days, setDays] = useState(3);
  const [travelers, setTravelers] = useState('情侶/夫妻');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedInterests.length === 0) {
      alert("請至少選擇一個興趣偏好");
      return;
    }
    onSubmit({ days, travelers, interests: selectedInterests });
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Calendar className="mr-2 text-kumamon-red" /> 智能行程規劃
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Days */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">預計天數</label>
          <div className="flex items-center space-x-4">
            <input 
              type="range" 
              min="1" 
              max="7" 
              value={days} 
              onChange={(e) => setDays(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-kumamon-red"
            />
            <span className="text-xl font-bold text-kumamon-red w-12 text-center">{days} 天</span>
          </div>
        </div>

        {/* Travelers */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Users size={16} className="mr-1" /> 同行對象
          </label>
          <select 
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-kumamon-red focus:border-transparent outline-none bg-white"
          >
            <option>獨自旅行</option>
            <option>情侶/夫妻</option>
            <option>家庭（帶小孩）</option>
            <option>家庭（帶長輩）</option>
            <option>朋友團體</option>
          </select>
        </div>

        {/* Interests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Heart size={16} className="mr-1" /> 興趣偏好 (多選)
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {INTEREST_OPTIONS.map(interest => (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`text-sm py-2 px-3 rounded-lg border transition-all duration-200 ${
                  selectedInterests.includes(interest)
                    ? 'bg-kumamon-red text-white border-kumamon-red shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-kumamon-red hover:text-kumamon-red'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-kumamon-black text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg transform active:scale-95 duration-100"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin mr-2" /> 正在規劃中...
            </>
          ) : (
            "生成專屬行程"
          )}
        </button>
      </form>
    </div>
  );
};

export default ItineraryForm;