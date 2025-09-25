import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { ChatMessage, Language } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export default function Advisor() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: getWelcomeMessage(language),
      isBot: true,
      timestamp: new Date(),
      language
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const getBotResponse = (userMessage: string, lang: Language): string => {
    const message = userMessage.toLowerCase();

    // Knowledge base for different languages
    const responses = {
      uz: {
        wheat: "Bug'doy ekish uchun:\n• Kuz mavsumida (oktyabr-noyabr) eking\n• Tuproq pH darajasi 6.0-7.5 bo'lishi kerak\n• Gektar uchun 180-220 kg urug' kerak\n• Muntazam sug'orish va o'g'itlash",
        tomato: "Pomidor yetishtirish:\n• Bahor boshida (mart-aprel) eking\n• Issiqxonada yoki ochiq maydonda\n• Haftasiga 2-3 marta sug'oring\n• Organik o'g'it qo'llang",
        fertilizer: "O'g'itlar haqida:\n• Azot o'g'iti o'sish uchun muhim\n• Fosfor ildiz tizimi uchun kerak\n• Kaliy mevalar uchun foydali\n• Organik o'g'itlarni ham ishlatish tavsiya qilinadi",
        disease: "Kasalliklardan himoya:\n• Preventiv choralar ko'ring\n• Sog'lom urug' tanlang\n• To'g'ri sug'orish rejimini saqlang\n• Kasallangan o'simliklarni olib tashlang",
        default: "Kechirasiz, men bu savolingizga javob berolmayapman. Quyidagi mavzularda yordam bera olaman:\n• Ekin turlari\n• O'g'itlar\n• Kasalliklar\n• Sug'orish"
      },
      ru: {
        wheat: "Выращивание пшеницы:\n• Сейте осенью (октябрь-ноябрь)\n• pH почвы должен быть 6.0-7.5\n• Норма высева 180-220 кг/га\n• Регулярный полив и подкормка",
        tomato: "Выращивание помидоров:\n• Сейте весной (март-апрель)\n• В теплице или открытом грунте\n• Поливайте 2-3 раза в неделю\n• Используйте органические удобрения",
        fertilizer: "О удобрениях:\n• Азотные удобрения важны для роста\n• Фосфор необходим для корневой системы\n• Калий полезен для плодов\n• Рекомендуется использовать органику",
        disease: "Защита от болезней:\n• Принимайте профилактические меры\n• Выбирайте здоровые семена\n• Соблюдайте режим полива\n• Удаляйте больные растения",
        default: "Извините, я не могу ответить на этот вопрос. Я могу помочь в следующих темах:\n• Виды культур\n• Удобрения\n• Болезни\n• Полив"
      },
      en: {
        wheat: "Wheat cultivation:\n• Plant in fall (October-November)\n• Soil pH should be 6.0-7.5\n• Seeding rate 180-220 kg/ha\n• Regular irrigation and fertilization",
        tomato: "Tomato growing:\n• Plant in spring (March-April)\n• In greenhouse or open field\n• Water 2-3 times per week\n• Use organic fertilizers",
        fertilizer: "About fertilizers:\n• Nitrogen fertilizers are important for growth\n• Phosphorus is needed for root system\n• Potassium is beneficial for fruits\n• Organic fertilizers are recommended",
        disease: "Disease protection:\n• Take preventive measures\n• Choose healthy seeds\n• Maintain proper irrigation regime\n• Remove diseased plants",
        default: "Sorry, I cannot answer this question. I can help with the following topics:\n• Crop types\n• Fertilizers\n• Diseases\n• Irrigation"
      }
    };

    const langResponses = responses[lang];

    if (message.includes('wheat') || message.includes('bug\'doy') || message.includes('пшениц')) {
      return langResponses.wheat;
    } else if (message.includes('tomato') || message.includes('pomidor') || message.includes('помидор')) {
      return langResponses.tomato;
    } else if (message.includes('fertilizer') || message.includes('o\'g\'it') || message.includes('удобрен')) {
      return langResponses.fertilizer;
    } else if (message.includes('disease') || message.includes('kasallik') || message.includes('болезн')) {
      return langResponses.disease;
    } else {
      return langResponses.default;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date(),
      language
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText, language),
        isBot: true,
        timestamp: new Date(),
        language
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{t('advisor.title')}</h1>
        <p className="text-gray-600 mt-2">
          Get expert advice on crop management, fertilizers, and farming techniques.
        </p>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm border flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 ${
                message.isBot ? 'justify-start' : 'justify-end'
              }`}
            >
              {message.isBot && (
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-green-600" />
                </div>
              )}
              
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isBot
                    ? 'bg-gray-100 text-gray-800'
                    : 'bg-green-600 text-white'
                }`}
              >
                <p className="whitespace-pre-line text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.isBot ? 'text-gray-500' : 'text-green-100'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>

              {!message.isBot && (
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-green-600" />
              </div>
              <div className="bg-gray-100 px-4 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="border-t p-4">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t('advisor.askQuestion')}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function getWelcomeMessage(language: Language): string {
  const messages = {
    uz: "Salom! Men AgroSmart AI yordamchisiman. Qishloq xo'jaligi, ekinlar, o'g'itlar va kasalliklar haqida savollaringiz bo'lsa, bemalol so'rang!",
    ru: "Привет! Я AI помощник AgroSmart. Если у вас есть вопросы о сельском хозяйстве, культурах, удобрениях и болезнях растений, смело спрашивайте!",
    en: "Hello! I'm the AgroSmart AI assistant. If you have questions about agriculture, crops, fertilizers, and plant diseases, feel free to ask!"
  };
  
  return messages[language];
}