import React, { useState, useRef, useEffect } from 'react';
import { POPULAR_ATTRACTIONS, KUMAMOTO_FOODS, TRANSPORT_INFO } from './constants';
import { ChatMessage, ViewState, ItineraryRequest } from './types';
import { createChatSession, generateItineraryPlan } from './services/geminiService';
import AttractionCard from './components/AttractionCard';
import ChatMessageItem from './components/ChatMessageItem';
import ItineraryForm from './components/ItineraryForm';
import FoodGuide from './components/FoodGuide';
import TransportGuide from './components/TransportGuide';
import ReactMarkdown from 'react-markdown';
import { Map, MessageCircle, Compass, Home, Send, Loader2, Menu, X, Utensils, Ticket } from 'lucide-react';
import { Chat, GenerateContentResponse } from "@google/genai";

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Chat State
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '你好！我是熊本自由行助手。想知道熊本城怎麼去？還是想找好吃的生馬肉餐廳？隨時問我蒙！' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Itinerary State
  const [itineraryResult, setItineraryResult] = useState<string | null>(null);
  const [isItineraryLoading, setIsItineraryLoading] = useState(false);

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initialize Chat Session
  useEffect(() => {
    const initChat = async () => {
        try {
            const session = createChatSession();
            setChatSession(session);
        } catch (e) {
            console.error("Failed to init chat", e);
        }
    };
    initChat();
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !chatSession || isChatLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: inputMessage };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsChatLoading(true);

    try {
      // Stream response for better UX
      const resultStream = await chatSession.sendMessageStream({ message: userMsg.text });
      
      let fullText = '';
      let groundingMetadata = undefined;

      // We need to add a placeholder message for the streaming content
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of resultStream) {
          const c = chunk as GenerateContentResponse;
          const newText = c.text || '';
          fullText += newText;
          
          if (c.candidates && c.candidates[0]?.groundingMetadata) {
             groundingMetadata = c.candidates[0].groundingMetadata;
          }

          setMessages(prev => {
              const newArr = [...prev];
              newArr[newArr.length - 1] = { 
                  role: 'model', 
                  text: fullText,
                  groundingMetadata: groundingMetadata 
              };
              return newArr;
          });
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: '抱歉，我現在有點累，請稍後再試試。', isError: true }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleItinerarySubmit = async (data: ItineraryRequest) => {
    setIsItineraryLoading(true);
    setItineraryResult(null);
    const result = await generateItineraryPlan(data);
    setItineraryResult(result);
    setIsItineraryLoading(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <div className="space-y-12 pb-12">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-[500px]">
              <img 
                src="https://picsum.photos/1920/1080?random=10" 
                alt="Kumamoto Castle" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 md:p-12">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">探索火之國</h1>
                <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-8">
                  熊本城、阿蘇火山、黑川溫泉... 讓 AI 助手為您打造最完美的熊本之旅。
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => setCurrentView(ViewState.ITINERARY)}
                    className="px-8 py-3 bg-kumamon-red text-white font-bold rounded-full hover:bg-red-600 transition shadow-lg flex items-center justify-center"
                  >
                    <Compass className="mr-2" /> 開始規劃行程
                  </button>
                  <button 
                    onClick={() => setCurrentView(ViewState.CHAT)}
                    className="px-8 py-3 bg-white text-kumamon-black font-bold rounded-full hover:bg-gray-100 transition shadow-lg flex items-center justify-center"
                  >
                    <MessageCircle className="mr-2" /> 詢問導遊
                  </button>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
               <div 
                  onClick={() => setCurrentView(ViewState.ATTRACTIONS)}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100"
               >
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-kumamon-red mb-4">
                     <Map />
                  </div>
                  <h3 className="text-lg font-bold mb-2">景點導覽</h3>
                  <p className="text-gray-500 text-sm">精選必去景點，附交通方式與建議時間。</p>
               </div>
               <div 
                  onClick={() => setCurrentView(ViewState.FOOD)}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100"
               >
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4">
                     <Utensils />
                  </div>
                  <h3 className="text-lg font-bold mb-2">美食地圖</h3>
                  <p className="text-gray-500 text-sm">拉麵、馬肉刺身、芥末蓮藕... 饕客必看。</p>
               </div>
               <div 
                  onClick={() => setCurrentView(ViewState.TRANSPORT)}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100"
               >
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                     <Ticket />
                  </div>
                  <h3 className="text-lg font-bold mb-2">交通攻略</h3>
                  <p className="text-gray-500 text-sm">市電、巴士、JR，各種票券與搭乘指南。</p>
               </div>
               <div 
                  onClick={() => setCurrentView(ViewState.ITINERARY)}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100"
               >
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4">
                     <Compass />
                  </div>
                  <h3 className="text-lg font-bold mb-2">智能規劃</h3>
                  <p className="text-gray-500 text-sm">輸入天數與興趣，AI 立即生成行程表。</p>
               </div>
            </div>
            
            {/* Quick Recommendation Preview */}
            <div className="px-4">
                <div className="flex justify-between items-end mb-6">
                    <h2 className="text-3xl font-bold text-gray-800">精選景點</h2>
                    <button 
                        onClick={() => setCurrentView(ViewState.ATTRACTIONS)}
                        className="text-kumamon-red font-medium hover:underline"
                    >
                        查看更多
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {POPULAR_ATTRACTIONS.slice(0, 3).map(attr => (
                        <AttractionCard key={attr.id} attraction={attr} />
                    ))}
                </div>
            </div>
          </div>
        );

      case ViewState.ATTRACTIONS:
        return (
          <div className="pb-12 px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-2 mt-4">熊本熱門景點</h2>
             <p className="text-gray-500 mb-8">精選必訪的觀光、自然與購物熱點。</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {POPULAR_ATTRACTIONS.map(attr => (
                <AttractionCard key={attr.id} attraction={attr} />
              ))}
            </div>
          </div>
        );

      case ViewState.FOOD:
        return (
          <div className="pb-12 px-4 max-w-5xl mx-auto">
             <FoodGuide foods={KUMAMOTO_FOODS} />
          </div>
        );

      case ViewState.TRANSPORT:
        return (
          <div className="pb-12 px-4 max-w-4xl mx-auto">
             <TransportGuide items={TRANSPORT_INFO} />
          </div>
        );

      case ViewState.ITINERARY:
        return (
          <div className="max-w-4xl mx-auto pb-12 px-4">
            <div className="grid grid-cols-1 gap-8">
              {!itineraryResult && (
                 <ItineraryForm onSubmit={handleItinerarySubmit} isLoading={isItineraryLoading} />
              )}
              
              {isItineraryLoading && (
                  <div className="bg-white p-12 rounded-2xl shadow-lg border border-gray-100 text-center">
                       <div className="animate-spin w-16 h-16 border-4 border-kumamon-red border-t-transparent rounded-full mx-auto mb-6"></div>
                       <h3 className="text-xl font-bold text-gray-800">AI 正在為您規劃行程...</h3>
                       <p className="text-gray-500 mt-2">這可能需要幾秒鐘，請喝杯茶稍等片刻。</p>
                  </div>
              )}

              {itineraryResult && (
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 animate-fade-in">
                  <div className="flex justify-between items-center mb-6 border-b pb-4">
                      <h2 className="text-2xl font-bold text-gray-800">您的專屬行程</h2>
                      <button 
                        onClick={() => setItineraryResult(null)}
                        className="text-sm text-gray-500 hover:text-kumamon-red underline"
                      >
                        重新規劃
                      </button>
                  </div>
                  <div className="markdown-body text-gray-700 leading-relaxed">
                    <ReactMarkdown
                        components={{
                            h1: ({node, ...props}) => <h1 className="text-2xl font-bold mb-4 mt-6 text-kumamon-black border-l-4 border-kumamon-red pl-3" {...props} />,
                            h2: ({node, ...props}) => <h2 className="text-xl font-bold mb-3 mt-5 text-gray-800" {...props} />,
                            h3: ({node, ...props}) => <h3 className="text-lg font-bold mb-2 mt-4 text-gray-700" {...props} />,
                            ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
                            ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-bold text-kumamon-red" {...props} />,
                            li: ({node, ...props}) => <li className="" {...props} />,
                        }}
                    >
                        {itineraryResult}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case ViewState.CHAT:
        return (
          <div className="h-[calc(100vh-140px)] flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 mx-4">
            {/* Chat Header */}
            <div className="bg-kumamon-black text-white p-4 flex items-center shadow-md z-10">
               <div className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></div>
               <h2 className="font-bold">熊本導遊助手 (AI Live)</h2>
            </div>
            
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 scroll-smooth">
              {messages.map((msg, index) => (
                <ChatMessageItem key={index} message={msg} />
              ))}
              {isChatLoading && (
                  <div className="flex items-center space-x-2 text-gray-400 text-sm ml-12 mb-4">
                      <Loader2 className="animate-spin w-4 h-4" />
                      <span>Thinking...</span>
                  </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !isChatLoading && handleSendMessage()}
                  placeholder="問問看：阿蘇火山現在開放嗎？"
                  disabled={isChatLoading}
                  className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-kumamon-red focus:border-transparent outline-none disabled:bg-gray-100 transition-all"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isChatLoading}
                  className="bg-kumamon-red text-white p-3 rounded-xl hover:bg-red-600 disabled:opacity-50 disabled:hover:bg-kumamon-red transition-colors shadow-md"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentView(ViewState.HOME)}>
              <div className="bg-kumamon-black text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-2">熊</div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">Kumamoto<span className="text-kumamon-red">Go</span></span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 items-center">
              <button 
                onClick={() => setCurrentView(ViewState.HOME)}
                className={`flex items-center px-2 py-2 text-sm font-medium transition-colors ${currentView === ViewState.HOME ? 'text-kumamon-red' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Home size={18} className="mr-1" /> 首頁
              </button>
              <button 
                onClick={() => setCurrentView(ViewState.ATTRACTIONS)}
                className={`flex items-center px-2 py-2 text-sm font-medium transition-colors ${currentView === ViewState.ATTRACTIONS ? 'text-kumamon-red' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Map size={18} className="mr-1" /> 景點
              </button>
              <button 
                onClick={() => setCurrentView(ViewState.FOOD)}
                className={`flex items-center px-2 py-2 text-sm font-medium transition-colors ${currentView === ViewState.FOOD ? 'text-kumamon-red' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Utensils size={18} className="mr-1" /> 美食
              </button>
              <button 
                onClick={() => setCurrentView(ViewState.TRANSPORT)}
                className={`flex items-center px-2 py-2 text-sm font-medium transition-colors ${currentView === ViewState.TRANSPORT ? 'text-kumamon-red' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Ticket size={18} className="mr-1" /> 交通
              </button>
              <button 
                onClick={() => setCurrentView(ViewState.ITINERARY)}
                className={`flex items-center px-2 py-2 text-sm font-medium transition-colors ${currentView === ViewState.ITINERARY ? 'text-kumamon-red' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Compass size={18} className="mr-1" /> 行程規劃
              </button>
              <button 
                onClick={() => setCurrentView(ViewState.CHAT)}
                className={`flex items-center px-4 py-2 rounded-full text-sm font-bold transition-all shadow-sm ${
                    currentView === ViewState.CHAT 
                    ? 'bg-kumamon-red text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <MessageCircle size={18} className="mr-1" /> AI 助手
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-500 hover:text-gray-900 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button 
                onClick={() => { setCurrentView(ViewState.HOME); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-kumamon-red rounded-lg"
              >
                首頁
              </button>
              <button 
                onClick={() => { setCurrentView(ViewState.ATTRACTIONS); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-kumamon-red rounded-lg"
              >
                景點一覽
              </button>
              <button 
                onClick={() => { setCurrentView(ViewState.FOOD); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-kumamon-red rounded-lg"
              >
                美食地圖
              </button>
              <button 
                onClick={() => { setCurrentView(ViewState.TRANSPORT); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-kumamon-red rounded-lg"
              >
                交通攻略
              </button>
              <button 
                onClick={() => { setCurrentView(ViewState.ITINERARY); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-kumamon-red rounded-lg"
              >
                行程規劃
              </button>
              <button 
                onClick={() => { setCurrentView(ViewState.CHAT); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-kumamon-red bg-red-50 rounded-lg"
              >
                AI 導遊助手
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full py-6 md:py-10">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-kumamon-black text-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2 font-bold text-lg">Kumamoto Travel Guide AI</p>
          <p className="text-gray-400 text-sm">Powered by Google Gemini 2.5 Flash & Pro</p>
          <p className="text-gray-500 text-xs mt-4">© 2024 AI Travel Assistant. Illustrations for demo purpose.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;