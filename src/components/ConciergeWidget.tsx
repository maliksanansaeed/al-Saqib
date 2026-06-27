import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, CheckCircle2, Plane, Star, Shield, Compass } from 'lucide-react';

type Message = {
  id: string;
  type: 'bot' | 'user';
  text: string;
  options?: string[];
};

export function ConciergeWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      text: 'Welcome to Al-Saqib Travels. I am here to personally guide you. What kind of journey are you planning today?',
      options: ['Premium Umrah', 'Luxury Tours', 'Flight Booking', 'Visa Assistance']
    }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    const userMsg: Message = { id: Date.now().toString(), type: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "Thank you. Our senior advisors will review your request and contact you shortly to curate your perfect itinerary. Please leave your email address or phone number below.";
      
      if (text.includes('Umrah')) {
        botResponse = "An excellent choice. We offer 5-star Haram-view accommodations and private transport. May I know your preferred travel month and the number of guests?";
      } else if (text.includes('Tour')) {
        botResponse = "Wonderful. From the Maldives to the Swiss Alps, we create bespoke escapes. Which region are you most interested in?";
      } else if (text.includes('@') || text.match(/\d{7,}/)) {
        botResponse = "Perfect. I have received your contact details. A dedicated travel director will reach out to you within the hour. Is there anything else you'd like to add?";
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: botResponse
      }]);
    }, 1000);
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-orange-500 text-white shadow-[0_0_30px_rgba(249,115,22,0.4)] flex items-center justify-center ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageSquare className="w-7 h-7" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-[400px] h-[600px] max-h-[80vh] bg-navy-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-navy-950 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center relative border border-orange-500/30">
                  <Bot className="w-5 h-5 text-orange-500" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-navy-950 rounded-full"></span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Al-Saqib Concierge</h3>
                  <p className="text-white/50 text-xs">Personal Travel Advisor</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-navy-900/50">
              <div className="text-center mb-6">
                <span className="text-[10px] uppercase tracking-widest text-white/40 bg-white/5 px-3 py-1 rounded-full">Today</span>
              </div>
              
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.type === 'user' 
                      ? 'bg-orange-500 text-white rounded-tr-sm' 
                      : 'bg-navy-800 text-white/90 border border-white/5 rounded-tl-sm'
                  }`}>
                    {msg.text}
                  </div>
                  
                  {/* Options if bot */}
                  {msg.options && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleSend(opt)}
                          className="px-4 py-2 rounded-full bg-white/5 hover:bg-orange-500 hover:text-white border border-white/10 text-white/70 text-xs transition-colors"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-navy-950 border-t border-white/5">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputText);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-navy-800 border border-white/10 rounded-full px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-orange-500/50 transition-colors"
                />
                <button 
                  type="submit"
                  disabled={!inputText.trim()}
                  className="w-11 h-11 rounded-full bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-white transition-opacity"
                >
                  <Send className="w-5 h-5 ml-1" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
