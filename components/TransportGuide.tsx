import React from 'react';
import { TransportItem } from '../types';
import { Ticket, Info } from 'lucide-react';

interface TransportGuideProps {
  items: TransportItem[];
}

const TransportGuide: React.FC<TransportGuideProps> = ({ items }) => {
  return (
    <div className="space-y-8">
      <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center">
            <Ticket className="mr-2 text-blue-500" /> 熊本交通全攻略
        </h2>
        <p className="text-gray-600">
            從市區的路面電車到前往阿蘇的觀光列車，這裡整理了您需要的所有交通資訊。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {items.map((item) => {
            const Icon = item.icon;
            return (
                <div key={item.id} className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                    <div className="flex items-start">
                        <div className="bg-gray-100 p-3 rounded-full mr-4 text-gray-700">
                            <Icon size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                            <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                {item.details.map((detail, idx) => (
                                    <div key={idx} className="bg-gray-50 p-3 rounded-lg border-l-4 border-kumamon-black">
                                        <span className="block text-xs text-gray-500 font-semibold mb-1">{detail.label}</span>
                                        <span className="block text-sm text-gray-800 font-medium">{detail.value}</span>
                                    </div>
                                ))}
                            </div>

                            {item.tips && (
                                <div className="flex items-start text-xs text-blue-600 bg-blue-50 p-3 rounded-lg">
                                    <Info size={14} className="mr-2 mt-0.5 shrink-0" />
                                    <span>小撇步：{item.tips}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};

export default TransportGuide;