import React from 'react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage, GroundingChunk } from '../types';
import { Bot, User, MapPin, ExternalLink, Info } from 'lucide-react';

interface ChatMessageItemProps {
  message: ChatMessage;
}

const ChatMessageItem: React.FC<ChatMessageItemProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // Helper to render grounding sources (Web or Maps)
  const renderGroundingSources = (chunks?: GroundingChunk[]) => {
    if (!chunks || chunks.length === 0) return null;

    const sources = chunks.filter(c => c.web || c.maps);

    if (sources.length === 0) return null;

    return (
      <div className="mt-3 pt-3 border-t border-gray-200 text-xs">
        <div className="font-semibold text-gray-500 mb-2 flex items-center">
          <Info size={12} className="mr-1" /> 參考資料來源:
        </div>
        <div className="flex flex-wrap gap-2">
          {sources.map((chunk, idx) => {
            if (chunk.web) {
              return (
                <a 
                  key={idx} 
                  href={chunk.web.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center bg-blue-50 text-blue-700 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                >
                  <ExternalLink size={10} className="mr-1" />
                  <span className="truncate max-w-[150px]">{chunk.web.title}</span>
                </a>
              );
            }
            if (chunk.maps) {
               return (
                <a 
                  key={idx} 
                  href={chunk.maps.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center bg-green-50 text-green-700 px-2 py-1 rounded hover:bg-green-100 transition-colors"
                >
                  <MapPin size={10} className="mr-1" />
                  <span className="truncate max-w-[150px]">{chunk.maps.title}</span>
                </a>
              );
            }
            return null;
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${isUser ? 'bg-kumamon-black ml-3' : 'bg-kumamon-red mr-3'} text-white shadow-sm`}>
          {isUser ? <User size={20} /> : <Bot size={20} />}
        </div>

        {/* Message Bubble */}
        <div className={`relative px-4 py-3 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed overflow-hidden ${
          isUser 
            ? 'bg-kumamon-black text-white rounded-tr-none' 
            : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
        }`}>
          {message.isError ? (
            <span className="text-red-500 font-medium">⚠️ {message.text}</span>
          ) : (
            <div className={`markdown-body ${isUser ? 'text-white' : 'text-gray-800'}`}>
              <ReactMarkdown 
                 components={{
                  ul: ({node, ...props}) => <ul className="list-disc pl-4 mb-2 space-y-1" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal pl-4 mb-2 space-y-1" {...props} />,
                  li: ({node, ...props}) => <li className="mb-1" {...props} />,
                  h1: ({node, ...props}) => <h1 className="text-lg font-bold mb-2 mt-2" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-base font-bold mb-2 mt-2" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-bold text-kumamon-red" {...props} />,
                  p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                  a: ({node, ...props}) => <a className="text-blue-500 underline hover:text-blue-700" target="_blank" {...props} />
                }}
              >
                {message.text}
              </ReactMarkdown>
            </div>
          )}
          
          {!isUser && renderGroundingSources(message.groundingMetadata?.groundingChunks)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessageItem;