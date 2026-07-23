"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
  time: string;
};

const quickReplies = [
  { en: "I want to buy a property", ur: "میں پراپرٹی خریدنا چاہتا ہوں" },
  { en: "I want to sell my property", ur: "میں اپنی پراپرٹی بیچنا چاہتا ہوں" },
  { en: "DHA Files information", ur: "DHA فائلز کی معلومات" },
  { en: "Book an appointment", ur: "اپوائنٹمنٹ بک کریں" },
];

const botResponses: Record<string, { en: string; ur: string }> = {
  default: {
    en: "Thank you for your message! Our team will get back to you shortly. For immediate assistance, please WhatsApp us at +92 333 4818866.",
    ur: "آپ کے پیغام کا شکریہ! ہماری ٹیم جلد آپ سے رابطہ کرے گی۔"
  },
  buy: {
    en: "Great! We have properties in DHA, Bahria Town, and Lake City. Would you like to browse our listings?",
    ur: "بہت اچھا! ہمارے پاس DHA، بحریہ ٹاؤن اور لیک سٹی میں پراپرٹیز موجود ہیں۔"
  },
  sell: {
    en: "We can help you sell your property at the best market rate. Please share your property details.",
    ur: "ہم آپ کی پراپرٹی بہترین قیمت پر فروخت کرنے میں مدد کر سکتے ہیں۔"
  },
  dha: {
    en: "We have DHA Phase 10, Commercial, and Residential files available. Current rates are updated daily.",
    ur: "ہمارے پاس DHA فیز 10، کمرشل اور رہائشی فائلز دستیاب ہیں۔"
  },
  appointment: {
    en: "You can book an appointment through our website or WhatsApp us at +92 333 4818866.",
    ur: "آپ ہماری ویب سائٹ سے یا +92 333 4818866 پر واٹس ایپ کر کے اپوائنٹمنٹ بک کر سکتے ہیں۔"
  }
};

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOpen = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      const welcomeMsg: Message = {
        id: 1,
        text: language === "ur"
          ? "السلام علیکم! EHN میں خوش آمدید۔ میں آپ کی کیسے مدد کر سکتا ہوں؟"
          : "Welcome to EHN! 👋 How can I help you today?",
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([welcomeMsg]);
    }
  };

  const getBotResponse = (userMsg: string): string => {
    const msg = userMsg.toLowerCase();
    if (msg.includes("buy") || msg.includes("خرید")) return botResponses.buy[language];
    if (msg.includes("sell") || msg.includes("بیچ")) return botResponses.sell[language];
    if (msg.includes("dha") || msg.includes("file")) return botResponses.dha[language];
    if (msg.includes("appointment") || msg.includes("book")) return botResponses.appointment[language];
    return botResponses.default[language];
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: messages.length + 1,
      text: text.trim(),
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: messages.length + 2,
        text: getBotResponse(text),
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <>
      {/* Small Chat Toggle Button */}
      <button
        onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
        className={`fixed bottom-6 right-4 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 ${
          isOpen ? "bg-red-500 hover:bg-red-600" : "bg-brand-green hover:bg-brand-green-dark"
        }`}
        aria-label="Live Chat"
      >
        {isOpen ? (
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-80 sm:w-96 h-[450px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-green to-brand-green-dark p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">EHN</span>
            </div>
            <div className="flex-1">
              <div className="text-white font-semibold text-sm">EHN Support</div>
              <div className="flex items-center gap-1 text-green-300 text-xs">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Online
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                  msg.sender === "user"
                    ? "bg-brand-green text-white rounded-br-md"
                    : "bg-white text-gray-800 shadow-sm rounded-bl-md"
                }`}>
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${msg.sender === "user" ? "text-white/70" : "text-gray-400"}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {messages.length <= 2 && (
            <div className="p-3 bg-gray-50 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(language === "ur" ? reply.ur : reply.en)}
                    className="text-xs bg-white border border-brand-green/30 text-brand-green px-3 py-1.5 rounded-full hover:bg-brand-green hover:text-white transition-all"
                  >
                    {language === "ur" ? reply.ur : reply.en}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={language === "ur" ? "پیغام لکھیں..." : "Type a message..."}
                className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 focus:border-brand-green outline-none text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-brand-green hover:bg-brand-green-dark text-white w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
