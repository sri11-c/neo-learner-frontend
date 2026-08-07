'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Mic, Sparkles, BookOpen, Navigation, MessageSquare, Volume2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const getLocalizedReply = (text: string, lang: string): string => {
  const lowercase = text.toLowerCase();
  
  const replies: Record<string, { pronunciation: string; grammar: string; navigation: string; level: string; default: string }> = {
    en: {
      pronunciation: "To pronounce 'ನಮಸ್ಕಾರ' (Namaskara), divide it as Na-mas-ka-ra. The 'a' sounds are short like in 'but'. Would you like me to speak it for you?",
      grammar: "In English literacy, remember that the subject and verb must agree. For example, 'She plays' (singular) is correct, while 'She play' is incorrect.",
      navigation: "You can navigate to the Lessons view from the sidebar to continue studying, or click the Placement Assessment option to calibrate your roadmap!",
      level: "NeoLearner adapts to your answers. Completing correct answers raises your rating (difficulty score) and unlocks advanced lessons!",
      default: "That's an excellent question! In NeoLearner, we focus on step-by-step reading, writing, and vocabulary development. Let's practice drawing letters or matching words to build your skills."
    },
    ta: {
      pronunciation: "'நமஸ்காரம்' என்பதை Na-mas-ka-ra என உச்சரிக்கவும். இதில் 'a' ஒலி 'but' என்ற வார்த்தையில் வருவது போன்றது. நான் உங்களுக்கு உச்சரித்துக் காட்டட்டுமா?",
      grammar: "ஆங்கிலத்தில், எழுவாயும் (Subject) பயனிலையும் (Verb) உடன்பட வேண்டும். உதாரணம்: 'She plays' என்பது சரி, 'She play' என்பது தவறு.",
      navigation: "பாடங்களைப் படிக்க நீங்கள் பக்கவாட்டு மெனுவில் உள்ள 'பாடங்கள்' பகுதிக்குச் செல்லலாம், அல்லது உங்கள் லெவலை சரிபார்க்க 'மதிப்பீடு' பகுதியை அழுத்தலாம்!",
      level: "NeoLearner உங்கள் பதில்களுக்கு ஏற்ப மாறுகிறது. சரியான பதில்கள் உங்கள் லெவலை உயர்த்தி அடுத்த கடினமான பாடங்களைத் திறக்கும்!",
      default: "இது ஒரு சிறந்த கேள்வி! NeoLearner இல், நாம் படிப்படியாக வாசித்தல், எழுதுதல் மற்றும் சொற்களஞ்சியப் பயிற்சிகளில் கவனம் செலுத்துகிறோம்."
    },
    hi: {
      pronunciation: "'नमस्कार' (Namaskara) का उच्चारण करने के लिए, इसे Na-mas-ka-ra के रूप में विभाजित करें। 'a' की आवाज़ 'but' की तरह छोटी होती है। क्या आप चाहते हैं कि मैं इसे आपके लिए बोलूँ?",
      grammar: "अंग्रेजी साक्षरता में, याद रखें कि विषय (Subject) और क्रिया (Verb) में सहमति होनी चाहिए। उदाहरण के लिए, 'She plays' सही है, जबकि 'She play' गलत है।",
      navigation: "आप अध्ययन जारी रखने के लिए साइडबार से पाठ (Lessons) दृश्य पर जा सकते हैं, या अपने स्तर को जांचने के लिए मूल्यांकन विकल्प पर क्लिक कर सकते हैं!",
      level: "NeoLearner आपके उत्तरों के अनुकूल बनता है। सही उत्तर देने से आपका स्तर बढ़ता है और उन्नत पाठ खुलते हैं!",
      default: "यह एक बेहतरीन प्रश्न है! NeoLearner में, हम चरण-दर-चरण पढ़ने, लिखने और शब्दावली विकास पर ध्यान केंद्रित करते हैं।"
    },
    kn: {
      pronunciation: "'ನಮಸ್ಕಾರ' (Namaskara) ಎಂದು ಉಚ್ಚರಿಸಲು, ಅದನ್ನು Na-mas-ka-ra ಎಂದು ವಿಂಗಡಿಸಿ. 'a' ಶಬ್ದಗಳು 'but' ನಂತೆ ಚಿಕ್ಕದಾಗಿರುತ್ತವೆ. ನಾನು ನಿಮಗಾಗಿ ಅದನ್ನು ಉಚ್ಚರಿಸಬೇಕೇ?",
      grammar: "ಇಂಗ್ಲಿಷ್ ಭಾಷೆಯಲ್ಲಿ, ಕರ್ತೃಪದ (Subject) ಮತ್ತು ಕ್ರಿಯಾಪದವು (Verb) ಪರಸ್ಪರ ಒಪ್ಪಬೇಕು. ಉದಾಹರಣೆಗೆ, 'She plays' ಸರಿಯಾಗಿದೆ, ಆದರೆ 'She play' ತಪ್ಪಾಗಿದೆ.",
      navigation: "ಅಧ್ಯಯನವನ್ನು ಮುಂದುವರಿಸಲು ನೀವು ಸೈಡ್‌ಬಾರ್‌ನಿಂದ ಪಾಠಗಳ (Lessons) ವಿಭಾಗಕ್ಕೆ ಹೋಗಬಹುದು, ಅಥವಾ ನಿಮ್ಮ ಮಟ್ಟವನ್ನು ಪರೀಕ್ಷಿಸಲು ಮೌಲ್ಯಮಾಪನ ಆಯ್ಕೆಯನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬಹುದು!",
      level: "NeoLearner ನಿಮ್ಮ ಉತ್ತರಗಳಿಗೆ ತಕ್ಕಂತೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ. ಸರಿಯಾದ ಉತ್ತರಗಳು ನಿಮ್ಮ ಮಟ್ಟವನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ ಮತ್ತು ಸುಧಾರಿತ ಪಾಠಗಳನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡುತ್ತವೆ!",
      default: "ಇದು ಅತ್ಯುತ್ತಮ ಪ್ರಶ್ನೆ! NeoLearner ನಲ್ಲಿ, ನಾವು ಹಂತ-ಹಂತವಾಗಿ ಓದುವುದು, ಬರೆಯುವುದು ಮತ್ತು ಶಬ್ದಕೋಶವನ್ನು ಬೆಳೆಸಿಕೊಳ್ಳುವುದರ ಮೇಲೆ ಗಮನ ಹರಿಸುತ್ತೇವೆ."
    },
    te: {
      pronunciation: "'నమస్కారం' (Namaskara) అని ఉచ్చరించడానికి, దానిని Na-mas-ka-ra గా విభజించండి. 'a' శబ్దాలు 'but' వలె చిన్నవిగా ఉంటాయి. నేను మీ కోసం దీనిని ఉచ్చరించాలా?",
      grammar: "ఇంగ్లీష్ భాషా నైపుణ్యంలో, కర్త (Subject) మరియు క్రియ (Verb) సరిపోలాలని గుర్తుంచుకోండి. ఉదాహరణకు, 'She plays' సరైనది, కానీ 'She play' తప్పు.",
      navigation: "చదువును కొనసాగించడానికి మీరు సైడ్‌బార్ నుండి పాఠాల (Lessons) విభాగానికి వెళ్ళవచ్చు, లేదా మీ స్థాయిని సరిచూసుకోవడానికి మూల్యాంకన ఎంపికను క్లిక్ చేయవచ్చు!",
      level: "NeoLearner మీ సమాధానాలకు అనుగుణంగా మారుతుంది. సరైన సమాధానాలు మీ స్థాయిని పెంచుతాయి మరియు అధునాతన పాఠాలను అన్‌లాక్ చేస్తాయి!",
      default: "ఇది చాలా మంచి ప్రశ్న! NeoLearner లో, మేము దశలవారీగా చదవడం, రాయడం మరియు పదజాలం అభివృద్ధి చేయడంపై దృష్టి పెడుతాము."
    },
    ml: {
      pronunciation: "'നമസ്കാരം' (Namaskara) എന്ന് ഉച്ചരിക്കാൻ, അതിനെ Na-mas-ka-ra എന്ന് തിരിക്കുക. 'a' ശബ്ദങ്ങൾ 'but' പോലെ ചെറുതാണ്. ഞാൻ നിങ്ങൾക്കായി ഇത് ഉച്ചരിക്കണോ?",
      grammar: "ഇംഗ്ലീഷ് ഭാഷയിൽ, കർത്താവും (Subject) ക്രിയയും (Verb) തമ്മിൽ യോജിക്കണം. ഉദാഹരണത്തിന്, 'She plays' ശരിയാണ്, എന്നാൽ 'She play' തെറ്റാണ്.",
      navigation: "പഠനം തുടരുന്നതിന് നിങ്ങൾക്ക് സൈഡ്ബാറിൽ നിന്ന് പാഠങ്ങളുടെ (Lessons) വിഭാഗത്തിലേക്ക് പോകാം, അല്ലെങ്കിൽ നിങ്ങളുടെ നില പരിശോധിക്കാൻ മൂല്യനിർണ്ണയം ക്ലിക്ക് ചെയ്യാം!",
      level: "NeoLearner നിങ്ങളുടെ ഉത്തരങ്ങൾക്കനുസരിച്ച് മാറുന്നു. ശരിയായ ഉത്തരങ്ങൾ നിങ്ങളുടെ നില ഉയർത്തുകയും പുതിയ പാഠങ്ങൾ തുറക്കുകയും ചെയ്യുന്നു!",
      default: "ഇത് വളരെ നല്ല ചോദ്യമാണ്! NeoLearner-ൽ, ഞങ്ങൾ ഘട്ടം ഘട്ടമായുള്ള വായന, എഴുത്ത്, പദാവലി വികസനം എന്നിവയിൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്നു."
    },
    es: {
      pronunciation: "Para pronunciar 'Namaskara', divídelo como Na-mas-ka-ra. Las vocales 'a' son cortas. ¿Te gustaría que lo pronuncie por ti?",
      grammar: "En la gramática inglesa, recuerda que el sujeto y el verbo deben concordar. Por ejemplo, 'She plays' es correcto, mientras que 'She play' es incorrecto.",
      navigation: "¡Puedes navegar a la vista de Lecciones desde la barra lateral para continuar estudiando, o hacer clic en Evaluación para ajustar tu ruta!",
      level: "NeoLearner se adapta a tus respuestas. ¡Responder correctamente sube tu nivel y desbloquea lecciones avanzadas!",
      default: "¡Es una excelente pregunta! En NeoLearner, nos enfocamos en el desarrollo paso a paso de la lectura, escritura y vocabulario."
    },
    ar: {
      pronunciation: "لنطق 'نماسکارا' (Namaskara)، قسّمها إلى Na-mas-ka-ra. أصوات حرف الـ 'a' قصيرة. هل تود أن أنطقها لك؟",
      grammar: "في اللغة الإنجليزية، تذكر أن الفاعل والفعل يجب أن يتطابقا. على سبيل المثال، الجملة 'She plays' صحيحة، بينما 'She play' غير صحيحة.",
      navigation: "يمكنك الانتقال إلى عرض الدروس من الشريط الجانبي لمواصلة الدراسة، أو النقر فوق التقييم التشخيصي لتحديد مستواك الدراسي!",
      level: "يتكيف نظام NeoLearner مع إجاباتك. الإجابات الصحيحة ترفع تقييمك وتفتح لك دروسًا متقدمة جديدة!",
      default: "هذا سؤال ممتاز! في NeoLearner، نركز على القراءة والكتابة وتطوير المفردات خطوة بخطوة."
    }
  };

  const currentReplies = replies[lang] || replies['en'];

  if (lowercase.includes('pronunciation') || lowercase.includes('pronounce') || lowercase.includes('ನಮಸ್ಕಾರ') || lowercase.includes('sound') || lowercase.includes('ഉച്ചാരണം') || lowercase.includes('உচ্ছரிப்பு') || lowercase.includes('उच्चारण') || lowercase.includes('ఉచ్చారణ')) {
    return currentReplies.pronunciation;
  } else if (lowercase.includes('grammar') || lowercase.includes('sentence') || lowercase.includes('correct') || lowercase.includes('വ്യാകരണം') || lowercase.includes('இலക്കணம்') || lowercase.includes('व्याकरण') || lowercase.includes('ವ್ಯಾಕರಣ') || lowercase.includes('వ్యాకరణం')) {
    return currentReplies.grammar;
  } else if (lowercase.includes('navigate') || lowercase.includes('where') || lowercase.includes('dashboard') || lowercase.includes('lessons') || lowercase.includes('വഴി') || lowercase.includes('வழி') || lowercase.includes('मार्ग') || lowercase.includes('ದಾರಿ') || lowercase.includes('ದಾರಿ')) {
    return currentReplies.navigation;
  } else if (lowercase.includes('level') || lowercase.includes('score') || lowercase.includes('proficiency') || lowercase.includes('നില') || lowercase.includes('நிலை') || lowercase.includes('स्तर') || lowercase.includes('ಮಟ್ಟ') || lowercase.includes('స్థాయి')) {
    return currentReplies.level;
  } else {
    return currentReplies.default;
  }
};

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ isOpen, onClose }) => {
  const { t, speakText, uiLanguage } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    setMessages([
      {
        sender: 'ai',
        text: t('ai.welcome')
      }
    ]);
  }, [t, uiLanguage]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    // User message
    const userMsg: Message = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Pre-add empty AI response block to hold stream values
    setMessages(prev => [...prev, { sender: 'ai', text: '...' }]);

    try {
      const token = localStorage.getItem('access_token');
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';
      const response = await fetch(
        `${baseUrl}/ai-assistant/chat-stream?message=${encodeURIComponent(text)}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (!response.body) {
        throw new Error("No response body");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      
      let accumText = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        accumText += chunk;
        
        // Update the placeholder AI block text
        setMessages(prev => {
          const next = [...prev];
          if (next.length > 0) {
            next[next.length - 1] = { sender: 'ai', text: accumText };
          }
          return next;
        });
      }

      // Auto-pronounce if specific words are triggered
      const lowercase = text.toLowerCase();
      if (lowercase.includes('pronunciation') || lowercase.includes('pronounce') || lowercase.includes('ನಮಸ್ಕಾರ')) {
        speakText("Namaskara");
      }
    } catch (err) {
      console.error("AI Assistant streaming failed, falling back to local model...", err);
      const aiText = getLocalizedReply(text, uiLanguage);
      setMessages(prev => {
        const next = [...prev];
        if (next.length > 0) {
          next[next.length - 1] = { sender: 'ai', text: aiText };
        }
        return next;
      });
    }
  };

  const handleSuggestions = (type: string) => {
    let text = '';
    if (type === 'doubts') text = t('ai.doubts');
    if (type === 'grammar') text = t('ai.grammar');
    if (type === 'pronunciation') text = t('ai.pronunciation');
    if (type === 'navigation') text = t('ai.navigation');
    
    handleSend(text);
  };

  const toggleVoiceRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate input voice based on locale
      const voiceInputMsg = uiLanguage === 'ta' ? "இலக்கண பாடம் உதவி செய்" 
                         : uiLanguage === 'hi' ? "व्याकरण पाठ में मदद करें"
                         : uiLanguage === 'kn' ? "ವ್ಯಾಕರಣ ಪಾಠಕ್ಕೆ ಸಹಾಯ ಮಾಡಿ"
                         : "Help me with English grammar lessons";
      handleSend(voiceInputMsg);
    } else {
      setIsRecording(true);
      // Mock voice detection stop after 2.5s
      setTimeout(() => {
        setIsRecording(false);
        const voiceQueryMsg = uiLanguage === 'ta' ? "உச்சரிப்பு விளக்கம் கொடு" 
                           : uiLanguage === 'hi' ? "नमस्कार का उच्चारण समझाएं"
                           : uiLanguage === 'kn' ? "ನಮಸ್ಕಾರ ಉಚ್ಚಾರಣೆ ತಿಳಿಸಿ"
                           : "Explain pronunciation of Karnataka";
        handleSend(voiceQueryMsg);
      }, 2500);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 w-85 md:w-96 h-[520px] z-50 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-float">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-4 flex items-center justify-between text-white shadow-sm">
        <div className="flex items-center space-x-2.5">
          <Sparkles className="w-5 h-5 text-teal-300 animate-pulse" />
          <span className="font-extrabold text-sm tracking-wide">NeoLearner AI Tutor</span>
        </div>
        <button 
          onClick={onClose} 
          className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Box */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar bg-slate-50/40 dark:bg-slate-950/20">
        {messages.map((msg, index) => (
          <div 
            key={index}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`shadow-sm transition-all ${
              msg.sender === 'user' 
                ? 'bg-purple-600 text-white rounded-2xl rounded-tr-none px-4 py-3 text-xs md:text-sm max-w-[85%] leading-relaxed' 
                : 'bg-indigo-50/70 dark:bg-indigo-950/40 text-slate-800 dark:text-slate-100 border border-indigo-100/50 dark:border-indigo-900/30 rounded-2xl rounded-tl-none px-4 py-3 text-xs md:text-sm max-w-[85%] leading-relaxed'
            }`}>
              {msg.text === '...' ? (
                <div className="flex space-x-1.5 items-center py-2 px-1">
                  <div className="w-2 h-2 bg-indigo-400 dark:bg-indigo-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-indigo-400 dark:bg-indigo-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-indigo-400 dark:bg-indigo-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              ) : (
                <p className="whitespace-pre-line">{msg.text}</p>
              )}
              {msg.sender === 'ai' && msg.text !== '...' && (
                <button 
                  onClick={() => speakText(msg.text)} 
                  className="mt-2.5 flex items-center space-x-1 text-[10px] text-purple-600 dark:text-purple-400 hover:underline font-bold"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen</span>
                </button>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800/65 flex gap-2 overflow-x-auto no-scrollbar bg-white dark:bg-slate-900">
        <button 
          onClick={() => handleSuggestions('doubts')}
          className="flex items-center space-x-1 flex-shrink-0 bg-slate-50 dark:bg-slate-950 text-[10px] md:text-xs text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:text-purple-600 hover:border-purple-200 dark:hover:border-purple-900 transition-all cursor-pointer"
        >
          <BookOpen className="w-3 h-3" />
          <span>{t('ai.doubts')}</span>
        </button>
        <button 
          onClick={() => handleSuggestions('grammar')}
          className="flex items-center space-x-1 flex-shrink-0 bg-slate-50 dark:bg-slate-950 text-[10px] md:text-xs text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:text-purple-600 hover:border-purple-200 dark:hover:border-purple-900 transition-all cursor-pointer"
        >
          <MessageSquare className="w-3 h-3" />
          <span>{t('ai.grammar')}</span>
        </button>
        <button 
          onClick={() => handleSuggestions('pronunciation')}
          className="flex items-center space-x-1 flex-shrink-0 bg-slate-50 dark:bg-slate-950 text-[10px] md:text-xs text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:text-purple-600 hover:border-purple-200 dark:hover:border-purple-900 transition-all cursor-pointer"
        >
          <Volume2 className="w-3 h-3" />
          <span>{t('ai.pronunciation')}</span>
        </button>
        <button 
          onClick={() => handleSuggestions('navigation')}
          className="flex items-center space-x-1 flex-shrink-0 bg-slate-50 dark:bg-slate-950 text-[10px] md:text-xs text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 px-3 py-1.5 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:text-purple-600 hover:border-purple-200 dark:hover:border-purple-900 transition-all cursor-pointer"
        >
          <Navigation className="w-3 h-3" />
          <span>{t('ai.navigation')}</span>
        </button>
      </div>

      {/* Input panel */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
        className="p-4 border-t border-slate-100 dark:border-slate-800/65 flex items-center space-x-3 bg-white dark:bg-slate-900"
      >
        <button
          type="button"
          onClick={toggleVoiceRecording}
          className={`p-2.5 rounded-2xl transition-all duration-300 border cursor-pointer ${
            isRecording 
              ? 'bg-red-500 border-red-500 text-white animate-pulse' 
              : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 text-slate-500 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/30'
          }`}
          title={t('ai.voice_chat')}
        >
          <Mic className="w-4 h-4" />
        </button>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={t('ai.placeholder')}
          className="flex-1 px-4 py-2.5 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50 dark:bg-slate-950 text-foreground transition-all"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="p-2.5 bg-purple-600 disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white rounded-2xl hover:bg-purple-700 active:scale-95 transition-all shadow-md shadow-purple-600/10 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
