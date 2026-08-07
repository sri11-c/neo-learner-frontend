/**
 * Language Context - Three-Language Architecture
 * 
 * 1. UI Language - Interface language (buttons, navigation, settings)
 * 2. Native Language - Learner's first language (explanations, hints, feedback)
 * 3. Target Language - Language being learned (lesson content)
 */

'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '@/lib/api';

export interface Language {
  id: string;
  code: string;
  name: string;
  native_name: string;
  flag: string;
}

interface LanguageContextType {
  // Language selections
  uiLanguage: Language | null;
  nativeLanguage: Language | null;
  targetLanguage: Language | null;
  
  // Available languages
  languages: Language[];
  
  // Setters
  setUiLanguage: (languageId: string) => void;
  setNativeLanguage: (languageId: string) => void;
  setTargetLanguage: (languageId: string) => void;
  
  // Translation function
  t: (key: string, params?: Record<string, string>) => string;
  
  // Native language translation (for hints, explanations)
  tn: (key: string, params?: Record<string, string>) => string;
  
  // Loading states
  loading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionaries (will be loaded from backend or JSON files)
const translations: Record<string, Record<string, string>> = {
  'en-US': {
    // Navigation
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.about': 'About',
    'nav.help': 'Help',
    'nav.login': 'Login',
    'nav.signup': 'Get Started',
    'nav.dashboard': 'Dashboard',
    'nav.roadmap': 'Learning Roadmap',
    'nav.recommendations': 'AI Recommendations',
    'nav.assessments': 'Assessments',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    'nav.ai_assistant': 'AI Assistant',
    
    // Landing Page
    'landing.hero_title': 'Master Any Language with AI-Powered Learning',
    'landing.hero_subtitle': 'Personalized literacy education that adapts to your pace, powered by artificial intelligence. Learn to read, write, and communicate in your target language.',
    'landing.tagline': 'Why Choose NeoLearner',
    'landing.card_adaptive_title': 'Adaptive Learning Paths',
    'landing.card_adaptive_desc': 'AI-driven curriculum that adapts to your skill level, learning style, and progress in real-time.',
    'landing.card_buddy_title': 'AI Learning Companion',
    'landing.card_buddy_desc': 'Get instant feedback, personalized recommendations, and smart hints as you learn.',
    'landing.card_multilang_title': 'Multilingual Support',
    'landing.card_multilang_desc': 'Learn English, Tamil, Hindi, Telugu, Malayalam, Kannada, German, French, Japanese, Korean, and Mandarin Chinese.',
    
    // Dashboard
    'dashboard.welcome_user': 'Welcome',
    'dashboard.streak': 'Day Streak',
    'dashboard.continue_learning': 'Continue Learning',
    'dashboard.upcoming_lesson': 'Upcoming Lesson',
    'dashboard.no_achievements': 'No achievements yet. Complete lessons to earn badges!',
    
    // Recommendations
    'recommendations.title': 'AI Personalized Recommendations',
    'recommendations.subtitle': 'Based on your learning progress and goals',
    'recommendations.empty': 'No recommendations available. Complete your diagnostic assessment to get started.',
    'recommendations.reason': 'Reason',
    'recommendations.weak_skills': 'Focus Areas',
    'recommendations.estimated_time': 'Estimated Time',
    'recommendations.difficulty': 'Difficulty',
    'recommendations.confidence': 'Confidence',
    'recommendations.start_lesson': 'Start Lesson',
    
    // Onboarding
    'onboarding.take_assessment': 'Start Learning Now',
    'onboarding.profile_setup': 'Complete Your Profile',
    'onboarding.native_lang_title': 'Choose Your Native Language',
    'onboarding.native_lang_desc': 'This is the language you are most comfortable with. We\'ll use it to provide explanations and hints.',
    'onboarding.target_lang_title': 'Choose Your Learning Language',
    'onboarding.target_lang_desc': 'This is the language you want to learn. All lessons will be in this language.',
    'onboarding.enter_name': 'Your Name',
    
    // Auth
    'auth.welcome_back': 'Welcome Back',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.sign_in': 'Sign In',
    'auth.no_account': 'Don\'t have an account? Sign up',
    'auth.create_account': 'Create Account',
    'auth.full_name': 'Full Name',
    'auth.already_have_account': 'Already have an account? Sign in',
    
    // Lesson
    'lesson.play_audio': 'Play Audio',
    'lesson.next': 'Next',
    'lesson.previous': 'Previous',
    'lesson.submit': 'Submit',
    'lesson.complete': 'Complete Lesson',
    
    // Feedback
    'feedback.correct': 'Correct!',
    'feedback.incorrect': 'Incorrect. Try again.',
    'feedback.hint': 'Hint',
    'feedback.explanation': 'Explanation',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.ok': 'OK',
  },
  
  'ta-IN': {
    // Navigation
    'nav.home': 'முகப்பு',
    'nav.features': 'அம்சங்கள்',
    'nav.about': 'எங்களை பற்றி',
    'nav.help': 'உதவி',
    'nav.login': 'உள்நுழை',
    'nav.signup': 'தொடங்குங்கள்',
    'nav.dashboard': 'டாஷ்போர்டு',
    'nav.roadmap': 'கற்றல் பாதை',
    'nav.recommendations': 'AI பரிந்துரைகள்',
    'nav.assessments': 'மதிப்பீடுகள்',
    'nav.profile': 'சுயவிவரம்',
    'nav.logout': 'வெளியேறு',
    'nav.ai_assistant': 'AI உதவியாளர்',
    
    // Landing Page
    'landing.hero_title': 'AI-இயக்கப்படும் கற்றலுடன் எந்த மொழியையும் கற்றுக்கொள்ளுங்கள்',
    'landing.hero_subtitle': 'செயற்கை நுண்ணறிவால் இயக்கப்படும், உங்கள் வேகத்திற்கு ஏற்ப மாறும் தனிப்பயனாக்கப்பட்ட எழுத்தறிவு கல்வி. உங்கள் இலக்கு மொழியில் படிக்க, எழுத மற்றும் தொடர்பு கொள்ள கற்றுக்கொள்ளுங்கள்.',
    'landing.tagline': 'NeoLearner ஐ ஏன் தேர்வு செய்ய வேண்டும்',
    'landing.card_adaptive_title': 'தகவமைப்பு கற்றல் பாதைகள்',
    'landing.card_adaptive_desc': 'உங்கள் திறன் நிலை, கற்றல் பாணி மற்றும் முன்னேற்றத்திற்கு நேரடியாக ஏற்ப மாறும் AI-உந்துதல் பாடத்திட்டம்.',
    'landing.card_buddy_title': 'AI கற்றல் துணை',
    'landing.card_buddy_desc': 'நீங்கள் கற்கும்போது உடனடி கருத்து, தனிப்பயனாக்கப்பட்ட பரிந்துரைகள் மற்றும் புத்திசாலித்தனமான குறிப்புகளைப் பெறுங்கள்.',
    'landing.card_multilang_title': 'பல மொழி ஆதரவு',
    'landing.card_multilang_desc': 'ஆங்கிலம், தமிழ், இந்தி, தெலுங்கு, மலையாளம், கன்னடம், ஜெர்மன், பிரெஞ்சு, ஜப்பானிய, கொரிய மற்றும் மாண்டரின் சீன மொழிகளைக் கற்றுக்கொள்ளுங்கள்.',
    
    // Dashboard
    'dashboard.welcome_user': 'வரவேற்கிறோம்',
    'dashboard.streak': 'நாள் தொடர்ச்சி',
    'dashboard.continue_learning': 'கற்றலைத் தொடரவும்',
    'dashboard.upcoming_lesson': 'அடுத்த பாடம்',
    'dashboard.no_achievements': 'இன்னும் சாதனைகள் இல்லை. பேட்ஜ்களைப் பெற பாடங்களை முடிக்கவும்!',
    
    // Recommendations
    'recommendations.title': 'AI தனிப்பயனாக்கப்பட்ட பரிந்துரைகள்',
    'recommendations.subtitle': 'உங்கள் கற்றல் முன்னேற்றம் மற்றும் இலக்குகளின் அடிப்படையில்',
    'recommendations.empty': 'பரிந்துரைகள் எதுவும் இல்லை. தொடங்க உங்கள் நோய் கண்டறிதல் மதிப்பீட்டை முடிக்கவும்.',
    'recommendations.reason': 'காரணம்',
    'recommendations.weak_skills': 'கவனம் செலுத்த வேண்டிய பகுதிகள்',
    'recommendations.estimated_time': 'மதிப்பிடப்பட்ட நேரம்',
    'recommendations.difficulty': 'சிரமம்',
    'recommendations.confidence': 'நம்பிக்கை',
    'recommendations.start_lesson': 'பாடத்தை தொடங்கு',
    
    // Onboarding
    'onboarding.take_assessment': 'இப்போதே கற்றலைத் தொடங்குங்கள்',
    'onboarding.profile_setup': 'உங்கள் சுயவிவரத்தை நிரப்புங்கள்',
    'onboarding.native_lang_title': 'உங்கள் தாய்மொழியைத் தேர்ந்தெடுக்கவும்',
    'onboarding.native_lang_desc': 'இது நீங்கள் மிகவும் வசதியாக பேசும் மொழி. விளக்கங்கள் மற்றும் குறிப்புகளை வழங்க இதைப் பயன்படுத்துவோம்.',
    'onboarding.target_lang_title': 'உங்கள் கற்றல் மொழியைத் தேர்ந்தெடுக்கவும்',
    'onboarding.target_lang_desc': 'இது நீங்கள் கற்க விரும்பும் மொழி. எல்லா பாடங்களும் இந்த மொழியில் இருக்கும்.',
    'onboarding.enter_name': 'உங்கள் பெயர்',
    
    // Auth
    'auth.welcome_back': 'மீண்டும் வரவேற்கிறோம்',
    'auth.email': 'மின்னஞ்சல் முகவரி',
    'auth.password': 'கடவுச்சொல்',
    'auth.sign_in': 'உள்நுழை',
    'auth.no_account': 'கணக்கு இல்லையா? பதிவு செய்யுங்கள்',
    'auth.create_account': 'கணக்கை உருவாக்கு',
    'auth.full_name': 'முழு பெயர்',
    'auth.already_have_account': 'ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக',
    
    // Lesson
    'lesson.play_audio': 'ஒலி இயக்கு',
    'lesson.next': 'அடுத்து',
    'lesson.previous': 'முந்தைய',
    'lesson.submit': 'சமர்ப்பிக்க',
    'lesson.complete': 'பாடத்தை முடி',
    
    // Feedback
    'feedback.correct': 'சரியானது!',
    'feedback.incorrect': 'தவறு. மீண்டும் முயற்சிக்கவும்.',
    'feedback.hint': 'குறிப்பு',
    'feedback.explanation': 'விளக்கம்',
    
    // Common
    'common.loading': 'ஏற்றுகிறது...',
    'common.error': 'பிழை ஏற்பட்டது',
    'common.save': 'சேமி',
    'common.cancel': 'ரத்துசெய்',
    'common.close': 'மூடு',
    'common.ok': 'சரி',
  },
  
  'hi-IN': {
    // Navigation
    'nav.home': 'होम',
    'nav.features': 'विशेषताएं',
    'nav.about': 'के बारे में',
    'nav.help': 'सहायता',
    'nav.login': 'लॉग इन',
    'nav.signup': 'शुरू करें',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.roadmap': 'सीखने का रोडमैप',
    'nav.recommendations': 'AI सिफारिशें',
    'nav.assessments': 'मूल्यांकन',
    'nav.profile': 'प्रोफ़ाइल',
    'nav.logout': 'लॉग आउट',
    'nav.ai_assistant': 'AI सहायक',
    
    // Landing Page
    'landing.hero_title': 'AI-संचालित शिक्षा के साथ कोई भी भाषा सीखें',
    'landing.hero_subtitle': 'व्यक्तिगत साक्षरता शिक्षा जो आपकी गति के अनुसार अनुकूलित होती है, कृत्रिम बुद्धिमत्ता द्वारा संचालित। अपनी लक्ष्य भाषा में पढ़ना, लिखना और संवाद करना सीखें।',
    'landing.tagline': 'NeoLearner क्यों चुनें',
    'landing.card_adaptive_title': 'अनुकूली शिक्षण पथ',
    'landing.card_adaptive_desc': 'AI-संचालित पाठ्यक्रम जो आपके कौशल स्तर, सीखने की शैली और वास्तविक समय में प्रगति के अनुसार अनुकूलित होता है।',
    'landing.card_buddy_title': 'AI शिक्षण साथी',
    'landing.card_buddy_desc': 'जैसे ही आप सीखते हैं, तुरंत प्रतिक्रिया, व्यक्तिगत सिफारिशें और स्मार्ट संकेत प्राप्त करें।',
    'landing.card_multilang_title': 'बहुभाषी समर्थन',
    'landing.card_multilang_desc': 'अंग्रेजी, तमिल, हिंदी, तेलुगु, मलयालम, कन्नड़, जर्मन, फ्रेंच, जापानी, कोरियाई और मंदारिन चीनी सीखें।',
    
    // Dashboard
    'dashboard.welcome_user': 'स्वागत है',
    'dashboard.streak': 'दिन की लकीर',
    'dashboard.continue_learning': 'सीखना जारी रखें',
    'dashboard.upcoming_lesson': 'आगामी पाठ',
    'dashboard.no_achievements': 'अभी तक कोई उपलब्धि नहीं। बैज अर्जित करने के लिए पाठ पूरे करें!',
    
    // Recommendations
    'recommendations.title': 'AI व्यक्तिगत सिफारिशें',
    'recommendations.subtitle': 'आपकी सीखने की प्रगति और लक्ष्यों के आधार पर',
    'recommendations.empty': 'कोई सिफारिश उपलब्ध नहीं। शुरू करने के लिए अपना नैदानिक मूल्यांकन पूरा करें।',
    'recommendations.reason': 'कारण',
    'recommendations.weak_skills': 'ध्यान केंद्रित क्षेत्र',
    'recommendations.estimated_time': 'अनुमानित समय',
    'recommendations.difficulty': 'कठिनाई',
    'recommendations.confidence': 'आत्मविश्वास',
    'recommendations.start_lesson': 'पाठ शुरू करें',
    
    // Onboarding
    'onboarding.take_assessment': 'अभी सीखना शुरू करें',
    'onboarding.profile_setup': 'अपना प्रोफ़ाइल पूरा करें',
    'onboarding.native_lang_title': 'अपनी मातृभाषा चुनें',
    'onboarding.native_lang_desc': 'यह वह भाषा है जिसमें आप सबसे अधिक सहज हैं। हम इसका उपयोग स्पष्टीकरण और संकेत प्रदान करने के लिए करेंगे।',
    'onboarding.target_lang_title': 'अपनी सीखने की भाषा चुनें',
    'onboarding.target_lang_desc': 'यह वह भाषा है जो आप सीखना चाहते हैं। सभी पाठ इस भाषा में होंगे।',
    'onboarding.enter_name': 'आपका नाम',
    
    // Auth
    'auth.welcome_back': 'वापस स्वागत है',
    'auth.email': 'ईमेल पता',
    'auth.password': 'पासवर्ड',
    'auth.sign_in': 'साइन इन',
    'auth.no_account': 'खाता नहीं है? साइन अप करें',
    'auth.create_account': 'खाता बनाएं',
    'auth.full_name': 'पूरा नाम',
    'auth.already_have_account': 'पहले से खाता है? साइन इन करें',
    
    // Lesson
    'lesson.play_audio': 'ऑडियो चलाएं',
    'lesson.next': 'अगला',
    'lesson.previous': 'पिछला',
    'lesson.submit': 'जमा करें',
    'lesson.complete': 'पाठ पूरा करें',
    
    // Feedback
    'feedback.correct': 'सही!',
    'feedback.incorrect': 'गलत। फिर से कोशिश करें।',
    'feedback.hint': 'संकेत',
    'feedback.explanation': 'व्याख्या',
    
    // Common
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'एक त्रुटि हुई',
    'common.save': 'सहेजें',
    'common.cancel': 'रद्द करें',
    'common.close': 'बंद करें',
    'common.ok': 'ठीक है',
  },
  
  'te-IN': {
    // Navigation
    'nav.home': 'హోమ్',
    'nav.features': 'ఫీచర్లు',
    'nav.about': 'గురించి',
    'nav.help': 'సహాయం',
    'nav.login': 'లాగిన్',
    'nav.signup': 'ప్రారంభించండి',
    'nav.dashboard': 'డాష్‌బోర్డ్',
    'nav.roadmap': 'నేర్చుకునే మార్గం',
    'nav.recommendations': 'AI సిఫార్సులు',
    'nav.assessments': 'అంచనాలు',
    'nav.profile': 'ప్రొఫైల్',
    'nav.logout': 'లాగ్ అవుట్',
    'nav.ai_assistant': 'AI సహాయకుడు',
    
    // Landing Page
    'landing.hero_title': 'AI-శక్తితో ఏ భాషనైనా నేర్చుకోండి',
    'landing.hero_subtitle': 'కృత్రిమ మేధస్సుతో నడిచే, మీ వేగానికి అనుగుణంగా మారే వ్యక్తిగతీకరించిన అక్షరాస్యత విద్య. మీ లక్ష్య భాషలో చదవడం, వ్రాయడం మరియు సంభాషించడం నేర్చుకోండి.',
    'landing.tagline': 'NeoLearner ఎందుకు ఎంచుకోవాలి',
    'landing.card_adaptive_title': 'అనుకూల అభ్యాస మార్గాలు',
    'landing.card_adaptive_desc': 'మీ నైపుణ్య స్థాయి, అభ్యాస శైలి మరియు నిజ-సమయ పురోగతికి అనుగుణంగా మారే AI-ఆధారిత పాఠ్యప్రణాళిక.',
    'landing.card_buddy_title': 'AI అభ్యాస సహచరుడు',
    'landing.card_buddy_desc': 'మీరు నేర్చుకుంటున్నప్పుడు తక్షణ అభిప్రాయం, వ్యక్తిగత సిఫార్సులు మరియు స్మార్ట్ సూచనలు పొందండి.',
    'landing.card_multilang_title': 'బహుభాషా మద్దతు',
    'landing.card_multilang_desc': 'ఆంగ్లం, తమిళం, హిందీ, తెలుగు, మలయాళం, కన్నడ, జర్మన్, ఫ్రెంచ్, జపనీస్, కొరియన్ మరియు మాండరిన్ చైనీస్ నేర్చుకోండి.',
    
    // Dashboard
    'dashboard.welcome_user': 'స్వాగతం',
    'dashboard.streak': 'రోజుల స్ట్రీక్',
    'dashboard.continue_learning': 'అభ్యాసం కొనసాగించండి',
    'dashboard.upcoming_lesson': 'రాబోయే పాఠం',
    'dashboard.no_achievements': 'ఇంకా విజయాలు లేవు. బ్యాడ్జ్‌లు సంపాదించడానికి పాఠాలను పూర్తి చేయండి!',
    
    // Recommendations
    'recommendations.title': 'AI వ్యక్తిగత సిఫార్సులు',
    'recommendations.subtitle': 'మీ అభ్యాస పురోగతి మరియు లక్ష్యాల ఆధారంగా',
    'recommendations.empty': 'సిఫార్సులు అందుబాటులో లేవు. ప్రారంభించడానికి మీ నిర్ధారణ అంచనాను పూర్తి చేయండి.',
    'recommendations.reason': 'కారణం',
    'recommendations.weak_skills': 'దృష్టి ప్రాంతాలు',
    'recommendations.estimated_time': 'అంచనా సమయం',
    'recommendations.difficulty': 'కష్టం',
    'recommendations.confidence': 'విశ్వాసం',
    'recommendations.start_lesson': 'పాఠం ప్రారంభించండి',
    
    // Onboarding
    'onboarding.take_assessment': 'ఇప్పుడే నేర్చుకోవడం ప్రారంభించండి',
    'onboarding.profile_setup': 'మీ ప్రొఫైల్‌ను పూర్తి చేయండి',
    
    // Lesson
    'lesson.play_audio': 'ఆడియో ప్లే చేయండి',
    'lesson.next': 'తదుపరి',
    'lesson.previous': 'మునుపటి',
    'lesson.submit': 'సమర్పించండి',
    'lesson.complete': 'పాఠం పూర్తి చేయండి',
    
    // Feedback
    'feedback.correct': 'సరైనది!',
    'feedback.incorrect': 'తప్పు. మళ్లీ ప్రయత్నించండి.',
    'feedback.hint': 'సూచన',
    'feedback.explanation': 'వివరణ',
    
    // Common
    'common.loading': 'లోడ్ అవుతోంది...',
    'common.error': 'లోపం జరిగింది',
    'common.save': 'సేవ్ చేయండి',
    'common.cancel': 'రద్దు చేయండి',
    'common.close': 'మూసివేయండి',
    'common.ok': 'సరే',
  },
  
  'ml-IN': {
    // Navigation
    'nav.home': 'ഹോം',
    'nav.features': 'ഫീച്ചറുകൾ',
    'nav.about': 'കുറിച്ച്',
    'nav.help': 'സഹായം',
    'nav.login': 'ലോഗിൻ',
    'nav.signup': 'ആരംഭിക്കുക',
    'nav.dashboard': 'ഡാഷ്ബോർഡ്',
    'nav.roadmap': 'പഠന പാത',
    'nav.recommendations': 'AI ശുപാർശകൾ',
    'nav.assessments': 'വിലയിരുത്തലുകൾ',
    'nav.profile': 'പ്രൊഫൈൽ',
    'nav.logout': 'ലോഗ് ഔട്ട്',
    'nav.ai_assistant': 'AI സഹായി',
    
    // Landing Page
    'landing.hero_title': 'AI-പവർഡ് പഠനം കൊണ്ട് ഏത് ഭാഷയും പഠിക്കുക',
    'landing.hero_subtitle': 'കൃത്രിമ ബുദ്ധിയാൽ നയിക്കപ്പെടുന്ന, നിങ്ങളുടെ വേഗതയുമായി പൊരുത്തപ്പെടുന്ന വ്യക്തിഗത സാക്ഷരത വിദ്യാഭ്യാസം. നിങ്ങളുടെ ലക്ഷ്യ ഭാഷയിൽ വായിക്കാനും എഴുതാനും ആശയവിനിമയം നടത്താനും പഠിക്കുക.',
    'landing.tagline': 'എന്തുകൊണ്ട് NeoLearner തിരഞ്ഞെടുക്കണം',
    'landing.card_adaptive_title': 'അഡാപ്റ്റീവ് ലേണിംഗ് പാതകൾ',
    'landing.card_adaptive_desc': 'നിങ്ങളുടെ വൈദഗ്ധ്യ നിലവാരം, പഠന ശൈലി, തത്സമയ പുരോഗതി എന്നിവയുമായി പൊരുത്തപ്പെടുന്ന AI-നയിക്കപ്പെടുന്ന പാഠ്യപദ്ധതി.',
    'landing.card_buddy_title': 'AI പഠന കൂട്ടാളി',
    'landing.card_buddy_desc': 'നിങ്ങൾ പഠിക്കുമ്പോൾ തൽക്ഷണ ഫീഡ്‌ബാക്ക്, വ്യക്തിഗത ശുപാർശകൾ, സ്മാർട്ട് സൂചനകൾ എന്നിവ നേടുക.',
    'landing.card_multilang_title': 'ബഹുഭാഷാ പിന്തുണ',
    'landing.card_multilang_desc': 'ഇംഗ്ലീഷ്, തമിഴ്, ഹിന്ദി, തെലുങ്ക്, മലയാളം, കന്നട, ജർമ്മൻ, ഫ്രഞ്ച്, ജാപ്പനീസ്, കൊറിയൻ, മാൻഡറിൻ ചൈനീസ് എന്നിവ പഠിക്കുക.',
    
    // Dashboard
    'dashboard.welcome_user': 'സ്വാഗതം',
    'dashboard.streak': 'ദിവസ സ്ട്രീക്ക്',
    'dashboard.continue_learning': 'പഠനം തുടരുക',
    'dashboard.upcoming_lesson': 'വരാനിരിക്കുന്ന പാഠം',
    'dashboard.no_achievements': 'ഇതുവരെ നേട്ടങ്ങളില്ല. ബാഡ്ജുകൾ നേടാൻ പാഠങ്ങൾ പൂർത്തിയാക്കുക!',
    
    // Recommendations
    'recommendations.title': 'AI വ്യക്തിഗത ശുപാർശകൾ',
    'recommendations.subtitle': 'നിങ്ങളുടെ പഠന പുരോഗതിയും ലക്ഷ്യങ്ങളും അടിസ്ഥാനമാക്കി',
    'recommendations.empty': 'ശുപാർശകളൊന്നും ലഭ്യമല്ല. ആരംഭിക്കാൻ നിങ്ങളുടെ ഡയഗ്നോസ്റ്റിക് വിലയിരുത്തൽ പൂർത്തിയാക്കുക.',
    'recommendations.reason': 'കാരണം',
    'recommendations.weak_skills': 'ശ്രദ്ധ കേന്ദ്രീകരിക്കേണ്ട മേഖലകൾ',
    'recommendations.estimated_time': 'കണക്കാക്കിയ സമയം',
    'recommendations.difficulty': 'ബുദ്ധിമുട്ട്',
    'recommendations.confidence': 'ആത്മവിശ്വാസം',
    'recommendations.start_lesson': 'പാഠം ആരംഭിക്കുക',
    
    // Onboarding
    'onboarding.take_assessment': 'ഇപ്പോൾ പഠനം ആരംഭിക്കുക',
    'onboarding.profile_setup': 'നിങ്ങളുടെ പ്രൊഫൈൽ പൂർത്തിയാക്കുക',
    
    // Lesson
    'lesson.play_audio': 'ഓഡിയോ പ്ലേ ചെയ്യുക',
    'lesson.next': 'അടുത്തത്',
    'lesson.previous': 'മുമ്പത്തേത്',
    'lesson.submit': 'സമർപ്പിക്കുക',
    'lesson.complete': 'പാഠം പൂർത്തിയാക്കുക',
    
    // Feedback
    'feedback.correct': 'ശരിയാണ്!',
    'feedback.incorrect': 'തെറ്റ്. വീണ്ടും ശ്രമിക്കുക.',
    'feedback.hint': 'സൂചന',
    'feedback.explanation': 'വിശദീകരണം',
    
    // Common
    'common.loading': 'ലോഡ് ചെയ്യുന്നു...',
    'common.error': 'ഒരു പിശക് സംഭവിച്ചു',
    'common.save': 'സേവ് ചെയ്യുക',
    'common.cancel': 'റദ്ദാക്കുക',
    'common.close': 'അടയ്ക്കുക',
    'common.ok': 'ശരി',
  },
  
  'kn-IN': {
    // Navigation
    'nav.home': 'ಹೋಮ್',
    'nav.features': 'ವೈಶಿಷ್ಟ್ಯಗಳು',
    'nav.about': 'ಬಗ್ಗೆ',
    'nav.help': 'ಸಹಾಯ',
    'nav.login': 'ಲಾಗಿನ್',
    'nav.signup': 'ಪ್ರಾರಂಭಿಸಿ',
    'nav.dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    'nav.roadmap': 'ಕಲಿಕೆಯ ಮಾರ್ಗ',
    'nav.recommendations': 'AI ಶಿಫಾರಸುಗಳು',
    'nav.assessments': 'ಮೌಲ್ಯಮಾಪನಗಳು',
    'nav.profile': 'ಪ್ರೊಫೈಲ್',
    'nav.logout': 'ಲಾಗ್ ಔಟ್',
    'nav.ai_assistant': 'AI ಸಹಾಯಕ',
    
    // Landing Page
    'landing.hero_title': 'AI-ಚಾಲಿತ ಕಲಿಕೆಯೊಂದಿಗೆ ಯಾವುದೇ ಭಾಷೆಯನ್ನು ಕಲಿಯಿರಿ',
    'landing.hero_subtitle': 'ಕೃತ್ರಿಮ ಬುದ್ಧಿಮತ್ತೆಯಿಂದ ನಡೆಸಲ್ಪಡುವ, ನಿಮ್ಮ ವೇಗಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳುವ ವೈಯಕ್ತಿಕ ಸಾಕ್ಷರತೆ ಶಿಕ್ಷಣ. ನಿಮ್ಮ ಗುರಿ ಭಾಷೆಯಲ್ಲಿ ಓದಲು, ಬರೆಯಲು ಮತ್ತು ಸಂವಹನ ಮಾಡಲು ಕಲಿಯಿರಿ.',
    'landing.tagline': 'NeoLearner ಅನ್ನು ಏಕೆ ಆರಿಸಬೇಕು',
    'landing.card_adaptive_title': 'ಅನುಕೂಲ ಕಲಿಕೆ ಮಾರ್ಗಗಳು',
    'landing.card_adaptive_desc': 'ನಿಮ್ಮ ಕೌಶಲ್ಯ ಮಟ್ಟ, ಕಲಿಕೆಯ ಶೈಲಿ ಮತ್ತು ನೈಜ-ಸಮಯದ ಪ್ರಗತಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ AI-ಚಾಲಿತ ಪಠ್ಯಕ್ರಮ.',
    'landing.card_buddy_title': 'AI ಕಲಿಕೆ ಸಹಚರ',
    'landing.card_buddy_desc': 'ನೀವು ಕಲಿಯುತ್ತಿರುವಾಗ ತತ್ಕ್ಷಣದ ಪ್ರತಿಕ್ರಿಯೆ, ವೈಯಕ್ತಿಕ ಶಿಫಾರಸುಗಳು ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಸುಳಿವುಗಳನ್ನು ಪಡೆಯಿರಿ.',
    'landing.card_multilang_title': 'ಬಹುಭಾಷಾ ಬೆಂಬಲ',
    'landing.card_multilang_desc': 'ಇಂಗ್ಲಿಷ್, ತಮಿಳು, ಹಿಂದಿ, ತೆಲುಗು, ಮಲಯಾಳಂ, ಕನ್ನಡ, ಜರ್ಮನ್, ಫ್ರೆಂಚ್, ಜಪಾನೀಸ್, ಕೊರಿಯನ್ ಮತ್ತು ಮ್ಯಾಂಡರಿನ್ ಚೈನೀಸ್ ಕಲಿಯಿರಿ.',
    
    // Dashboard
    'dashboard.welcome_user': 'ಸ್ವಾಗತ',
    'dashboard.streak': 'ದಿನಗಳ ಸ್ಟ್ರೀಕ್',
    'dashboard.continue_learning': 'ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ',
    'dashboard.upcoming_lesson': 'ಮುಂಬರುವ ಪಾಠ',
    'dashboard.no_achievements': 'ಇನ್ನೂ ಸಾಧನೆಗಳಿಲ್ಲ. ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಲು ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ!',
    
    // Recommendations
    'recommendations.title': 'AI ವೈಯಕ್ತಿಕ ಶಿಫಾರಸುಗಳು',
    'recommendations.subtitle': 'ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಗತಿ ಮತ್ತು ಗುರಿಗಳ ಆಧಾರದ ಮೇಲೆ',
    'recommendations.empty': 'ಯಾವುದೇ ಶಿಫಾರಸುಗಳು ಲಭ್ಯವಿಲ್ಲ. ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ರೋಗನಿರ್ಣಯ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
    'recommendations.reason': 'ಕಾರಣ',
    'recommendations.weak_skills': 'ಗಮನ ಕೇಂದ್ರಿಸುವ ಪ್ರದೇಶಗಳು',
    'recommendations.estimated_time': 'ಅಂದಾಜು ಸಮಯ',
    'recommendations.difficulty': 'ಕಷ್ಟ',
    'recommendations.confidence': 'ಆತ್ಮವಿಶ್ವಾಸ',
    'recommendations.start_lesson': 'ಪಾಠವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
    
    // Onboarding
    'onboarding.take_assessment': 'ಈಗಲೇ ಕಲಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ',
    'onboarding.profile_setup': 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ',
    
    // Lesson
    'lesson.play_audio': 'ಆಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ',
    'lesson.next': 'ಮುಂದೆ',
    'lesson.previous': 'ಹಿಂದಿನ',
    'lesson.submit': 'ಸಲ್ಲಿಸಿ',
    'lesson.complete': 'ಪಾಠವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ',
    
    // Feedback
    'feedback.correct': 'ಸರಿಯಾಗಿದೆ!',
    'feedback.incorrect': 'ತಪ್ಪು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'feedback.hint': 'ಸುಳಿವು',
    'feedback.explanation': 'ವಿವರಣೆ',
    
    // Common
    'common.loading': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    'common.error': 'ದೋಷ ಸಂಭವಿಸಿದೆ',
    'common.save': 'ಉಳಿಸಿ',
    'common.cancel': 'ರದ್ದುಗೊಳಿಸಿ',
    'common.close': 'ಮುಚ್ಚಿ',
    'common.ok': 'ಸರಿ',
  },
  
  'de-DE': {
    // Navigation
    'nav.home': 'Startseite',
    'nav.features': 'Funktionen',
    'nav.about': 'Über uns',
    'nav.help': 'Hilfe',
    'nav.login': 'Anmelden',
    'nav.signup': 'Loslegen',
    'nav.dashboard': 'Dashboard',
    'nav.roadmap': 'Lernpfad',
    'nav.recommendations': 'KI-Empfehlungen',
    'nav.assessments': 'Bewertungen',
    'nav.profile': 'Profil',
    'nav.logout': 'Abmelden',
    'nav.ai_assistant': 'KI-Assistent',
    
    // Landing Page
    'landing.hero_title': 'Jede Sprache mit KI-gestütztem Lernen meistern',
    'landing.hero_subtitle': 'Personalisierte Alphabetisierungsbildung, die sich an Ihr Tempo anpasst, angetrieben von künstlicher Intelligenz. Lernen Sie, in Ihrer Zielsprache zu lesen, zu schreiben und zu kommunizieren.',
    'landing.tagline': 'Warum NeoLearner wählen',
    'landing.card_adaptive_title': 'Adaptive Lernpfade',
    'landing.card_adaptive_desc': 'KI-gesteuertes Curriculum, das sich in Echtzeit an Ihr Fähigkeitsniveau, Ihren Lernstil und Ihren Fortschritt anpasst.',
    'landing.card_buddy_title': 'KI-Lernbegleiter',
    'landing.card_buddy_desc': 'Erhalten Sie sofortiges Feedback, personalisierte Empfehlungen und intelligente Hinweise während des Lernens.',
    'landing.card_multilang_title': 'Mehrsprachige Unterstützung',
    'landing.card_multilang_desc': 'Lernen Sie Englisch, Tamil, Hindi, Telugu, Malayalam, Kannada, Deutsch, Französisch, Japanisch, Koreanisch und Mandarin-Chinesisch.',
    
    // Dashboard
    'dashboard.welcome_user': 'Willkommen',
    'dashboard.streak': 'Tage-Streak',
    'dashboard.continue_learning': 'Weiter lernen',
    'dashboard.upcoming_lesson': 'Kommende Lektion',
    'dashboard.no_achievements': 'Noch keine Erfolge. Schließen Sie Lektionen ab, um Abzeichen zu verdienen!',
    
    // Recommendations
    'recommendations.title': 'KI-personalisierte Empfehlungen',
    'recommendations.subtitle': 'Basierend auf Ihrem Lernfortschritt und Ihren Zielen',
    'recommendations.empty': 'Keine Empfehlungen verfügbar. Schließen Sie Ihre diagnostische Bewertung ab, um zu beginnen.',
    'recommendations.reason': 'Grund',
    'recommendations.weak_skills': 'Schwerpunktbereiche',
    'recommendations.estimated_time': 'Geschätzte Zeit',
    'recommendations.difficulty': 'Schwierigkeit',
    'recommendations.confidence': 'Vertrauen',
    'recommendations.start_lesson': 'Lektion starten',
    
    // Onboarding
    'onboarding.take_assessment': 'Jetzt mit dem Lernen beginnen',
    'onboarding.profile_setup': 'Vervollständigen Sie Ihr Profil',
    
    // Lesson
    'lesson.play_audio': 'Audio abspielen',
    'lesson.next': 'Weiter',
    'lesson.previous': 'Zurück',
    'lesson.submit': 'Absenden',
    'lesson.complete': 'Lektion abschließen',
    
    // Feedback
    'feedback.correct': 'Richtig!',
    'feedback.incorrect': 'Falsch. Versuchen Sie es erneut.',
    'feedback.hint': 'Hinweis',
    'feedback.explanation': 'Erklärung',
    
    // Common
    'common.loading': 'Wird geladen...',
    'common.error': 'Ein Fehler ist aufgetreten',
    'common.save': 'Speichern',
    'common.cancel': 'Abbrechen',
    'common.close': 'Schließen',
    'common.ok': 'OK',
  },
  
  'fr-FR': {
    // Navigation
    'nav.home': 'Accueil',
    'nav.features': 'Fonctionnalités',
    'nav.about': 'À propos',
    'nav.help': 'Aide',
    'nav.login': 'Se connecter',
    'nav.signup': 'Commencer',
    'nav.dashboard': 'Tableau de bord',
    'nav.roadmap': 'Parcours d\'apprentissage',
    'nav.recommendations': 'Recommandations IA',
    'nav.assessments': 'Évaluations',
    'nav.profile': 'Profil',
    'nav.logout': 'Se déconnecter',
    'nav.ai_assistant': 'Assistant IA',
    
    // Landing Page
    'landing.hero_title': 'Maîtrisez n\'importe quelle langue avec l\'apprentissage assisté par IA',
    'landing.hero_subtitle': 'Éducation à l\'alphabétisation personnalisée qui s\'adapte à votre rythme, propulsée par l\'intelligence artificielle. Apprenez à lire, écrire et communiquer dans votre langue cible.',
    'landing.tagline': 'Pourquoi choisir NeoLearner',
    'landing.card_adaptive_title': 'Parcours d\'apprentissage adaptatifs',
    'landing.card_adaptive_desc': 'Programme piloté par l\'IA qui s\'adapte à votre niveau de compétence, votre style d\'apprentissage et vos progrès en temps réel.',
    'landing.card_buddy_title': 'Compagnon d\'apprentissage IA',
    'landing.card_buddy_desc': 'Obtenez des retours instantanés, des recommandations personnalisées et des indices intelligents pendant que vous apprenez.',
    'landing.card_multilang_title': 'Support multilingue',
    'landing.card_multilang_desc': 'Apprenez l\'anglais, le tamoul, l\'hindi, le télougou, le malayalam, le kannada, l\'allemand, le français, le japonais, le coréen et le chinois mandarin.',
    
    // Dashboard
    'dashboard.welcome_user': 'Bienvenue',
    'dashboard.streak': 'Série de jours',
    'dashboard.continue_learning': 'Continuer l\'apprentissage',
    'dashboard.upcoming_lesson': 'Prochaine leçon',
    'dashboard.no_achievements': 'Aucune réussite pour le moment. Terminez des leçons pour gagner des badges!',
    
    // Recommendations
    'recommendations.title': 'Recommandations personnalisées par IA',
    'recommendations.subtitle': 'Basées sur vos progrès et objectifs d\'apprentissage',
    'recommendations.empty': 'Aucune recommandation disponible. Complétez votre évaluation diagnostique pour commencer.',
    'recommendations.reason': 'Raison',
    'recommendations.weak_skills': 'Domaines d\'attention',
    'recommendations.estimated_time': 'Temps estimé',
    'recommendations.difficulty': 'Difficulté',
    'recommendations.confidence': 'Confiance',
    'recommendations.start_lesson': 'Commencer la leçon',
    
    // Onboarding
    'onboarding.take_assessment': 'Commencer à apprendre maintenant',
    'onboarding.profile_setup': 'Complétez votre profil',
    
    // Lesson
    'lesson.play_audio': 'Lire l\'audio',
    'lesson.next': 'Suivant',
    'lesson.previous': 'Précédent',
    'lesson.submit': 'Soumettre',
    'lesson.complete': 'Terminer la leçon',
    
    // Feedback
    'feedback.correct': 'Correct!',
    'feedback.incorrect': 'Incorrect. Réessayez.',
    'feedback.hint': 'Indice',
    'feedback.explanation': 'Explication',
    
    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Une erreur s\'est produite',
    'common.save': 'Enregistrer',
    'common.cancel': 'Annuler',
    'common.close': 'Fermer',
    'common.ok': 'OK',
  },
  
  'ja-JP': {
    // Navigation
    'nav.home': 'ホーム',
    'nav.features': '機能',
    'nav.about': 'について',
    'nav.help': 'ヘルプ',
    'nav.login': 'ログイン',
    'nav.signup': '始める',
    'nav.dashboard': 'ダッシュボード',
    'nav.roadmap': '学習ロードマップ',
    'nav.recommendations': 'AI推奨',
    'nav.assessments': '評価',
    'nav.profile': 'プロフィール',
    'nav.logout': 'ログアウト',
    'nav.ai_assistant': 'AIアシスタント',
    
    // Landing Page
    'landing.hero_title': 'AI駆動型学習であらゆる言語をマスター',
    'landing.hero_subtitle': '人工知能によって駆動される、あなたのペースに適応する個別化されたリテラシー教育。ターゲット言語で読む、書く、コミュニケーションを学びましょう。',
    'landing.tagline': 'NeoLearnerを選ぶ理由',
    'landing.card_adaptive_title': '適応型学習パス',
    'landing.card_adaptive_desc': 'スキルレベル、学習スタイル、リアルタイムの進捗に適応するAI駆動型カリキュラム。',
    'landing.card_buddy_title': 'AI学習コンパニオン',
    'landing.card_buddy_desc': '学習中に即座のフィードバック、パーソナライズされた推奨事項、スマートなヒントを取得します。',
    'landing.card_multilang_title': '多言語サポート',
    'landing.card_multilang_desc': '英語、タミル語、ヒンディー語、テルグ語、マラヤーラム語、カンナダ語、ドイツ語、フランス語、日本語、韓国語、標準中国語を学びます。',
    
    // Dashboard
    'dashboard.welcome_user': 'ようこそ',
    'dashboard.streak': '日間ストリーク',
    'dashboard.continue_learning': '学習を続ける',
    'dashboard.upcoming_lesson': '次のレッスン',
    'dashboard.no_achievements': 'まだ実績がありません。バッジを獲得するためにレッスンを完了してください！',
    
    // Recommendations
    'recommendations.title': 'AIパーソナライズド推奨',
    'recommendations.subtitle': '学習の進捗と目標に基づいて',
    'recommendations.empty': '推奨事項はありません。開始するには診断評価を完了してください。',
    'recommendations.reason': '理由',
    'recommendations.weak_skills': '焦点領域',
    'recommendations.estimated_time': '推定時間',
    'recommendations.difficulty': '難易度',
    'recommendations.confidence': '信頼度',
    'recommendations.start_lesson': 'レッスンを開始',
    
    // Onboarding
    'onboarding.take_assessment': '今すぐ学習を開始',
    'onboarding.profile_setup': 'プロフィールを完成させる',
    
    // Lesson
    'lesson.play_audio': '音声を再生',
    'lesson.next': '次へ',
    'lesson.previous': '前へ',
    'lesson.submit': '提出',
    'lesson.complete': 'レッスンを完了',
    
    // Feedback
    'feedback.correct': '正解！',
    'feedback.incorrect': '不正解。もう一度試してください。',
    'feedback.hint': 'ヒント',
    'feedback.explanation': '説明',
    
    // Common
    'common.loading': '読み込み中...',
    'common.error': 'エラーが発生しました',
    'common.save': '保存',
    'common.cancel': 'キャンセル',
    'common.close': '閉じる',
    'common.ok': 'OK',
  },
  
  'ko-KR': {
    // Navigation
    'nav.home': '홈',
    'nav.features': '기능',
    'nav.about': '소개',
    'nav.help': '도움말',
    'nav.login': '로그인',
    'nav.signup': '시작하기',
    'nav.dashboard': '대시보드',
    'nav.roadmap': '학습 로드맵',
    'nav.recommendations': 'AI 추천',
    'nav.assessments': '평가',
    'nav.profile': '프로필',
    'nav.logout': '로그아웃',
    'nav.ai_assistant': 'AI 어시스턴트',
    
    // Landing Page
    'landing.hero_title': 'AI 기반 학습으로 모든 언어를 마스터하세요',
    'landing.hero_subtitle': '인공 지능으로 구동되는, 당신의 속도에 맞춰 조정되는 개인화된 문해 교육. 목표 언어로 읽고, 쓰고, 의사소통하는 법을 배우세요.',
    'landing.tagline': 'NeoLearner를 선택하는 이유',
    'landing.card_adaptive_title': '적응형 학습 경로',
    'landing.card_adaptive_desc': '실시간으로 기술 수준, 학습 스타일 및 진행 상황에 적응하는 AI 구동 커리큘럼.',
    'landing.card_buddy_title': 'AI 학습 동반자',
    'landing.card_buddy_desc': '학습하는 동안 즉각적인 피드백, 개인화된 추천 및 스마트 힌트를 받으세요.',
    'landing.card_multilang_title': '다국어 지원',
    'landing.card_multilang_desc': '영어, 타밀어, 힌디어, 텔루구어, 말라얄람어, 칸나다어, 독일어, 프랑스어, 일본어, 한국어 및 표준 중국어를 배우세요.',
    
    // Dashboard
    'dashboard.welcome_user': '환영합니다',
    'dashboard.streak': '일 연속 기록',
    'dashboard.continue_learning': '학습 계속하기',
    'dashboard.upcoming_lesson': '다음 레슨',
    'dashboard.no_achievements': '아직 업적이 없습니다. 배지를 얻으려면 레슨을 완료하세요!',
    
    // Recommendations
    'recommendations.title': 'AI 개인화 추천',
    'recommendations.subtitle': '학습 진행 상황과 목표를 기반으로',
    'recommendations.empty': '추천 항목이 없습니다. 시작하려면 진단 평가를 완료하세요.',
    'recommendations.reason': '이유',
    'recommendations.weak_skills': '집중 영역',
    'recommendations.estimated_time': '예상 시간',
    'recommendations.difficulty': '난이도',
    'recommendations.confidence': '신뢰도',
    'recommendations.start_lesson': '레슨 시작',
    
    // Onboarding
    'onboarding.take_assessment': '지금 학습 시작',
    'onboarding.profile_setup': '프로필 완성하기',
    
    // Lesson
    'lesson.play_audio': '오디오 재생',
    'lesson.next': '다음',
    'lesson.previous': '이전',
    'lesson.submit': '제출',
    'lesson.complete': '레슨 완료',
    
    // Feedback
    'feedback.correct': '정답입니다!',
    'feedback.incorrect': '오답입니다. 다시 시도하세요.',
    'feedback.hint': '힌트',
    'feedback.explanation': '설명',
    
    // Common
    'common.loading': '로딩 중...',
    'common.error': '오류가 발생했습니다',
    'common.save': '저장',
    'common.cancel': '취소',
    'common.close': '닫기',
    'common.ok': '확인',
  },
  
  'zh-CN': {
    // Navigation
    'nav.home': '首页',
    'nav.features': '功能',
    'nav.about': '关于',
    'nav.help': '帮助',
    'nav.login': '登录',
    'nav.signup': '开始',
    'nav.dashboard': '仪表板',
    'nav.roadmap': '学习路线图',
    'nav.recommendations': 'AI推荐',
    'nav.assessments': '评估',
    'nav.profile': '个人资料',
    'nav.logout': '登出',
    'nav.ai_assistant': 'AI助手',
    
    // Landing Page
    'landing.hero_title': '通过AI驱动的学习掌握任何语言',
    'landing.hero_subtitle': '由人工智能驱动的个性化识字教育，适应您的节奏。学习用目标语言阅读、写作和交流。',
    'landing.tagline': '为什么选择NeoLearner',
    'landing.card_adaptive_title': '自适应学习路径',
    'landing.card_adaptive_desc': '实时适应您的技能水平、学习风格和进度的AI驱动课程。',
    'landing.card_buddy_title': 'AI学习伙伴',
    'landing.card_buddy_desc': '在学习过程中获得即时反馈、个性化推荐和智能提示。',
    'landing.card_multilang_title': '多语言支持',
    'landing.card_multilang_desc': '学习英语、泰米尔语、印地语、泰卢固语、马拉雅拉姆语、卡纳达语、德语、法语、日语、韩语和普通话。',
    
    // Dashboard
    'dashboard.welcome_user': '欢迎',
    'dashboard.streak': '天连续记录',
    'dashboard.continue_learning': '继续学习',
    'dashboard.upcoming_lesson': '即将到来的课程',
    'dashboard.no_achievements': '还没有成就。完成课程以获得徽章！',
    
    // Recommendations
    'recommendations.title': 'AI个性化推荐',
    'recommendations.subtitle': '基于您的学习进度和目标',
    'recommendations.empty': '没有可用的推荐。完成您的诊断评估以开始。',
    'recommendations.reason': '原因',
    'recommendations.weak_skills': '重点领域',
    'recommendations.estimated_time': '预计时间',
    'recommendations.difficulty': '难度',
    'recommendations.confidence': '信心',
    'recommendations.start_lesson': '开始课程',
    
    // Onboarding
    'onboarding.take_assessment': '立即开始学习',
    'onboarding.profile_setup': '完善您的资料',
    
    // Lesson
    'lesson.play_audio': '播放音频',
    'lesson.next': '下一个',
    'lesson.previous': '上一个',
    'lesson.submit': '提交',
    'lesson.complete': '完成课程',
    
    // Feedback
    'feedback.correct': '正确！',
    'feedback.incorrect': '不正确。再试一次。',
    'feedback.hint': '提示',
    'feedback.explanation': '解释',
    
    // Common
    'common.loading': '加载中...',
    'common.error': '发生错误',
    'common.save': '保存',
    'common.cancel': '取消',
    'common.close': '关闭',
    'common.ok': '确定',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [uiLanguage, setUiLanguageState] = useState<Language | null>(null);
  const [nativeLanguage, setNativeLanguageState] = useState<Language | null>(null);
  const [targetLanguage, setTargetLanguageState] = useState<Language | null>(null);
  const [loading, setLoading] = useState(true);

  // Load available languages
  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await api.get('/curriculum/languages');
        setLanguages(response.data);
        
        // Set default UI language from browser or localStorage
        const savedUILang = localStorage.getItem('neo_ui_language');
        const browserLang = navigator.language || 'en-US';
        const defaultLang = savedUILang || browserLang;
        
        const defaultLanguage = response.data.find((l: Language) => l.code === defaultLang) || response.data[0];
        setUiLanguageState(defaultLanguage);
        
      } catch (error) {
        console.error('Failed to load languages:', error);
        // Set fallback
        const fallbackLang: Language = {
          id: '1',
          code: 'en-US',
          name: 'English (US)',
          native_name: 'English',
          flag: '🇺🇸'
        };
        setLanguages([fallbackLang]);
        setUiLanguageState(fallbackLang);
      } finally {
        setLoading(false);
      }
    };

    fetchLanguages();
  }, []);

  const setUiLanguage = (languageId: string) => {
    const lang = languages.find(l => l.id === languageId);
    if (lang) {
      setUiLanguageState(lang);
      localStorage.setItem('neo_ui_language', lang.code);
    }
  };

  const setNativeLanguage = (languageId: string) => {
    const lang = languages.find(l => l.id === languageId);
    if (lang) {
      setNativeLanguageState(lang);
      localStorage.setItem('neo_native_language', lang.code);
    }
  };

  const setTargetLanguage = (languageId: string) => {
    const lang = languages.find(l => l.id === languageId);
    if (lang) {
      setTargetLanguageState(lang);
      localStorage.setItem('neo_target_language', lang.code);
    }
  };

  // Translate UI text
  const t = (key: string, params?: Record<string, string>): string => {
    const langCode = uiLanguage?.code || 'en-US';
    const dict = translations[langCode] || translations['en-US'];
    let text = dict[key] || key;
    
    // Replace parameters
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        text = text.replace(`{${key}}`, value);
      });
    }
    
    return text;
  };

  // Translate to native language (for explanations, hints)
  const tn = (key: string, params?: Record<string, string>): string => {
    const langCode = nativeLanguage?.code || uiLanguage?.code || 'en-US';
    const dict = translations[langCode] || translations['en-US'];
    let text = dict[key] || key;
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        text = text.replace(`{${key}}`, value);
      });
    }
    
    return text;
  };

  return (
    <LanguageContext.Provider
      value={{
        uiLanguage,
        nativeLanguage,
        targetLanguage,
        languages,
        setUiLanguage,
        setNativeLanguage,
        setTargetLanguage,
        t,
        tn,
        loading,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
