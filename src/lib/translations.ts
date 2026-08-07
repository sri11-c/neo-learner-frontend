export interface TranslationSchema {
  nav: {
    home: string;
    features: string;
    ai_assistant: string;
    about: string;
    help: string;
    login: string;
    signup: string;
    dashboard: string;
    settings: string;
    logout: string;
    profile: string;
    learn: string;
    practice: string;
    assessments: string;
    progress: string;
    library: string;
  };
  landing: {
    hero_title: string;
    hero_subtitle: string;
    start_journey: string;
    explore_features: string;
    tagline: string;
    card_adaptive_title: string;
    card_adaptive_desc: string;
    card_multilang_title: string;
    card_multilang_desc: string;
    card_voice_title: string;
    card_voice_desc: string;
    card_buddy_title: string;
    card_buddy_desc: string;
  };
  auth: {
    email: string;
    password: string;
    confirm_password: string;
    full_name: string;
    sign_in: string;
    sign_up: string;
    have_account: string;
    no_account: string;
    welcome_back: string;
    create_account: string;
    error_email_use: string;
    error_login_invalid: string;
    error_server_unavailable: string;
    error_user_not_found: string;
    error_wrong_password: string;
  };
  onboarding: {
    native_lang_title: string;
    native_lang_desc: string;
    target_lang_title: string;
    target_lang_desc: string;
    interaction_title: string;
    interaction_desc: string;
    assessment_title: string;
    assessment_desc: string;
    voice_input: string;
    voice_desc: string;
    text_input: string;
    text_desc: string;
    take_assessment: string;
    skip_assessment: string;
    next: string;
    back: string;
    finish: string;
    almost_there: string;
    almost_there_desc: string;
    enter_name: string;
    age_group: string;
    select_age: string;
    child: string;
    adult: string;
  };
  dashboard: {
    welcome_user: string;
    continue_learning: string;
    streak: string;
    level: string;
    achievements: string;
    recommended: string;
    weekly_progress: string;
    recent_activity: string;
    ai_recommendation: string;
    upcoming_lesson: string;
    lessons_completed: string;
    exercises_done: string;
    accuracy: string;
    badges_earned: string;
    no_achievements: string;
    today_goal: string;
    today_goal_desc: string;
  };
  handwriting: {
    title: string;
    draw_char: string;
    clear: string;
    check: string;
    accuracy: string;
    stroke_accuracy: string;
    success: string;
    try_again: string;
  };
  ai: {
    title: string;
    welcome: string;
    placeholder: string;
    send: string;
    voice_chat: string;
    doubts: string;
    grammar: string;
    pronunciation: string;
    navigation: string;
  };
}

export const translations: Record<string, TranslationSchema> = {
  en: {
    nav: {
      home: "Home",
      features: "Features",
      ai_assistant: "AI Assistant",
      about: "About",
      help: "Help",
      login: "Login",
      signup: "Sign Up",
      dashboard: "Dashboard",
      settings: "Settings",
      logout: "Logout",
      profile: "Profile",
      learn: "Learn",
      practice: "Practice",
      assessments: "Assessments",
      progress: "Progress",
      library: "Library"
    },
    landing: {
      hero_title: "Learn. Read. Grow Beyond.",
      hero_subtitle: "An AI-powered literacy assistant that adapts to your pace, understands you, and helps you succeed.",
      start_journey: "Start Your Journey",
      explore_features: "Explore Features",
      tagline: "REDEFINING LITERACY",
      card_adaptive_title: "Personalized Learning",
      card_adaptive_desc: "Adaptive lessons tailored exactly to your current level.",
      card_multilang_title: "Multi-Language UI",
      card_multilang_desc: "Translate the entire app dynamically into your native language.",
      card_voice_title: "Voice & Text",
      card_voice_desc: "Interact using spoken words or traditional text input.",
      card_buddy_title: "AI Study Buddy",
      card_buddy_desc: "A floating AI assistant always ready to guide and tutor you."
    },
    auth: {
      email: "Email Address",
      password: "Password",
      confirm_password: "Confirm Password",
      full_name: "Full Name",
      sign_in: "Sign In",
      sign_up: "Sign Up",
      have_account: "Already have an account? Login",
      no_account: "Don't have an account? Sign Up",
      welcome_back: "Welcome Back",
      create_account: "Create Your Account",
      error_email_use: "Registration failed. Email may already be in use.",
      error_login_invalid: "Login failed. Please verify your credentials.",
      error_server_unavailable: "Server is temporarily unavailable. Please verify your internet or local host.",
      error_user_not_found: "Account not found with this email.",
      error_wrong_password: "Incorrect password. Please try again."
    },
    onboarding: {
      native_lang_title: "Choose your native language",
      native_lang_desc: "This will translate the entire platform interface to help you learn.",
      target_lang_title: "What language do you want to learn?",
      target_lang_desc: "Choose the target literacy language you want to study.",
      interaction_title: "How would you like to interact?",
      interaction_desc: "You can switch between these modes at any time.",
      assessment_title: "Let's find your starting level",
      assessment_desc: "A quick diagnostic assessment to personalize your learning roadmap.",
      voice_input: "Voice Input",
      voice_desc: "Speak your responses and commands naturally.",
      text_input: "Type Input",
      text_desc: "Type out words and navigate using the keyboard.",
      take_assessment: "Take Placement Test",
      skip_assessment: "I'll skip for now (Start at Level 1)",
      next: "Next",
      back: "Back",
      finish: "Get Started",
      almost_there: "Almost there!",
      almost_there_desc: "Tell us a little more about yourself.",
      enter_name: "Enter your name",
      age_group: "Age Group",
      select_age: "Select your age group",
      child: "Child (under 13)",
      adult: "Adult (13 or older)"
    },
    dashboard: {
      welcome_user: "Good morning",
      continue_learning: "Continue Learning",
      streak: "Learning Streak",
      level: "Current Level",
      achievements: "Achievements",
      recommended: "Recommended for You",
      weekly_progress: "Weekly Progress",
      recent_activity: "Recent Activity",
      ai_recommendation: "AI Recommendation",
      upcoming_lesson: "Upcoming Lesson",
      lessons_completed: "Lessons Completed",
      exercises_done: "Exercises Done",
      accuracy: "Avg Accuracy",
      badges_earned: "Badges Earned",
      no_achievements: "No achievements unlocked yet. Complete lessons to earn badges!",
      today_goal: "Today's Goal",
      today_goal_desc: "Complete 1 lesson or assessment to extend your streak."
    },
    handwriting: {
      title: "Handwriting Canvas",
      draw_char: "Draw the character below",
      clear: "Clear Canvas",
      check: "Check Accuracy",
      accuracy: "Accuracy Rating",
      stroke_accuracy: "Stroke accuracy looks great!",
      success: "Excellent drawing!",
      try_again: "Drawing mismatch. Try tracing again!"
    },
    ai: {
      title: "AI Study Buddy",
      welcome: "Hello! I am your AI Study Buddy. Ask me anything about pronunciation, grammar, lessons, or profile setup!",
      placeholder: "Ask your question...",
      send: "Send",
      voice_chat: "Voice Mode",
      doubts: "Explain lesson doubts",
      grammar: "Check grammar",
      pronunciation: "Pronunciation tips",
      navigation: "How to navigate"
    }
  },
  hi: {
    nav: {
      home: "मुख्य पृष्ठ",
      features: "विशेषताएं",
      ai_assistant: "एआई सहायक",
      about: "हमारे बारे में",
      help: "सहायता",
      login: "लॉगिन",
      signup: "साइन अप",
      dashboard: "डैशबोर्ड",
      settings: "सेटिंग्स",
      logout: "लॉगआउट",
      profile: "प्रोफ़ाइल",
      learn: "सीखें",
      practice: "अभ्यास",
      assessments: "मूल्यांकन",
      progress: "प्रगति",
      library: "पुस्तकालय"
    },
    landing: {
      hero_title: "सीखें। पढ़ें। आगे बढ़ें।",
      hero_subtitle: "एक एआई-संचालित साक्षरता सहायक जो आपकी गति के अनुकूल बनता है, आपको समझता है, और आपको सफल होने में मदद करता है।",
      start_journey: "अपनी यात्रा शुरू करें",
      explore_features: "विशेषताओं का अन्वेषण करें",
      tagline: "साक्षरता को पुनर्परिभाषित करना",
      card_adaptive_title: "व्यक्तिगत शिक्षा",
      card_adaptive_desc: "आपके वर्तमान स्तर के अनुसार अनुकूलित पाठ।",
      card_multilang_title: "बहुभाषी इंटरफ़ेस",
      card_multilang_desc: "पूरी ऐप को तुरंत अपनी मातृभाषा में अनुवादित करें।",
      card_voice_title: "आवाज और पाठ",
      card_voice_desc: "बोलकर या टाइप करके इंटरैक्ट करें।",
      card_buddy_title: "एआई स्टडी बडी",
      card_buddy_desc: "एक फ्लोटिंग एआई सहायक जो हमेशा आपका मार्गदर्शन करने के लिए तैयार है।"
    },
    auth: {
      email: "ईमेल पता",
      password: "पासवर्ड",
      confirm_password: "पासवर्ड की पुष्टि करें",
      full_name: "पूरा नाम",
      sign_in: "साइन इन करें",
      sign_up: "साइन अप करें",
      have_account: "पहले से ही खाता है? लॉगिन करें",
      no_account: "खाता नहीं है? साइन अप करें",
      welcome_back: "आपका स्वागत है",
      create_account: "अपना खाता बनाएं",
      error_email_use: "पंजीकरण विफल रहा। ईमेल पहले से उपयोग में हो सकता है।",
      error_login_invalid: "लॉगिन विफल रहा। कृपया अपने क्रेडेंशियल सत्यापित करें।",
      error_server_unavailable: "सर्वर अस्थायी रूप से अनुपलब्ध है। कृपया अपना इंटरनेट या स्थानीय होस्ट सत्यापित करें।",
      error_user_not_found: "इस ईमेल के साथ कोई खाता नहीं मिला।",
      error_wrong_password: "गलत पासवर्ड। कृपया पुनः प्रयास करें।"
    },
    onboarding: {
      native_lang_title: "अपनी मातृभाषा चुनें",
      native_lang_desc: "यह आपको सीखने में मदद करने के लिए पूरे प्लेटफॉर्म इंटरफ़ेस का अनुवाद करेगा।",
      target_lang_title: "आप कौन सी भाषा सीखना चाहते हैं?",
      target_lang_desc: "वह लक्ष्य भाषा चुनें जिसे आप पढ़ना चाहते हैं।",
      interaction_title: "आप कैसे इंटरैक्ट करना पसंद करेंगे?",
      interaction_desc: "आप किसी भी समय इन मोड के बीच स्विच कर सकते हैं।",
      assessment_title: "आइए आपका शुरुआती स्तर खोजें",
      assessment_desc: "आपकी सीखने की योजना को व्यक्तिगत बनाने के लिए एक त्वरित प्रारंभिक मूल्यांकन।",
      voice_input: "आवाज इनपुट",
      voice_desc: "अपनी प्रतिक्रियाएं और कमांड प्राकृतिक रूप से बोलें।",
      text_input: "टाइप इनपुट",
      text_desc: "शब्दों को टाइप करें और कीबोर्ड का उपयोग करके नेविगेट करें।",
      take_assessment: "प्रारंभिक परीक्षा लें",
      skip_assessment: "अभी छोड़ें (स्तर 1 से शुरू करें)",
      next: "आगे",
      back: "पीछे",
      finish: "शुरू करें",
      almost_there: "बस थोड़ा और!",
      almost_there_desc: "हमें अपने बारे में थोड़ा और बताएं।",
      enter_name: "अपना नाम दर्ज करें",
      age_group: "आयु समूह",
      select_age: "अपना आयु समूह चुनें",
      child: "बच्चा (13 से कम)",
      adult: "वयस्क (13 या अधिक)"
    },
    dashboard: {
      welcome_user: "सुप्रभात",
      continue_learning: "सीखना जारी रखें",
      streak: "लगातार सीखने के दिन",
      level: "वर्तमान स्तर",
      achievements: "उपलब्धियां",
      recommended: "आपके लिए अनुशंसित पाठ",
      weekly_progress: "साप्ताहिक प्रगति",
      recent_activity: "हाल की गतिविधि",
      ai_recommendation: "एआई सिफारिशें",
      upcoming_lesson: "आगामी पाठ",
      lessons_completed: "पूरे किए गए पाठ",
      exercises_done: "किए गए अभ्यास",
      accuracy: "औसत शुद्धता",
      badges_earned: "अर्जित बैज",
      no_achievements: "अभी तक कोई उपलब्धि अनलॉक नहीं हुई है। बैज अर्जित करने के लिए पाठ पूरे करें!",
      today_goal: "आज का लक्ष्य",
      today_goal_desc: "अपनी निरंतरता बनाए रखने के लिए 1 पाठ या मूल्यांकन पूरा करें।"
    },
    handwriting: {
      title: "लेखन कैनवास",
      draw_char: "नीचे दिए गए अक्षर को लिखें",
      clear: "साफ़ करें",
      check: "सटीकता जांचें",
      accuracy: "सटीकता रेटिंग",
      stroke_accuracy: "लेखन की सटीकता उत्कृष्ट लग रही है!",
      success: "शानदार ड्राइंग!",
      try_again: "अक्षर मेल नहीं खाया। फिर से लिखने का प्रयास करें!"
    },
    ai: {
      title: "एआई स्टडी बडी",
      welcome: "नमस्ते! मैं आपका एआई स्टडी बडी हूँ। मुझसे उच्चारण, व्याकरण, पाठ या प्रोफ़ाइल सेटअप के बारे में कुछ भी पूछें!",
      placeholder: "अपना प्रश्न पूछें...",
      send: "भेजें",
      voice_chat: "आवाज मोड",
      doubts: "पाठ के संदेह स्पष्ट करें",
      grammar: "व्याकरण की जाँच करें",
      pronunciation: "उच्चारण युक्तियाँ",
      navigation: "नेविगेट कैसे करें"
    }
  },
  ta: {
    nav: {
      home: "முகப்பு",
      features: "அம்சங்கள்",
      ai_assistant: "AI உதவியாளர்",
      about: "எங்களைப் பற்றி",
      help: "உதவி",
      login: "உள்நுழை",
      signup: "பதிவு செய்",
      dashboard: "டாஷ்போர்டு",
      settings: "அமைப்புகள்",
      logout: "வெளியேறு",
      profile: "சுயவிவரம்",
      learn: "கற்க",
      practice: "பயிற்சி",
      assessments: "மதிப்பீடுகள்",
      progress: "முன்னேற்றம்",
      library: "நூலகம்"
    },
    landing: {
      hero_title: "கற்க. படிக்க. வளர.",
      hero_subtitle: "உங்கள் கற்றல் வேகத்திற்கு ஏற்ப மாறும், உங்களைப் புரிந்துகொண்டு, வெற்றிபெற உதவும் AI-ஆற்றல் கொண்ட கல்வி உதவியாளர்.",
      start_journey: "உங்கள் பயணத்தைத் தொடங்குங்கள்",
      explore_features: "அம்சங்களை ஆராயுங்கள்",
      tagline: "கற்றலை மறுவரையறை செய்தல்",
      card_adaptive_title: "தனிப்பயனாக்கப்பட்ட கற்றல்",
      card_adaptive_desc: "உங்கள் தற்போதைய நிலைக்கு ஏற்ப வடிவமைக்கப்பட்ட பாடங்கள்.",
      card_multilang_title: "பல்மொழி இடைமுகம்",
      card_multilang_desc: "முழு பயன்பாட்டையும் உடனடியாக உங்கள் தாய்மொழிக்கு மாற்றவும்.",
      card_voice_title: "குரல் மற்றும் உரை",
      card_voice_desc: "பேசுவதன் மூலமோ அல்லது தட்டச்சு செய்வதன் மூலமோ தொடர்பு கொள்ளுங்கள்.",
      card_buddy_title: "AI ஸ்டடி படி",
      card_buddy_desc: "உங்களுக்கு வழிகாட்ட எப்போதும் தயாராக இருக்கும் ஒரு மிதக்கும் AI உதவியாளர்."
    },
    auth: {
      email: "மின்னஞ்சல் முகவரி",
      password: "கடவுச்சொல்",
      confirm_password: "கடவுச்சொல்லை உறுதிப்படுத்துக",
      full_name: "முழு பெயர்",
      sign_in: "உள்நுழை",
      sign_up: "பதிவு செய்",
      have_account: "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக",
      no_account: "கணக்கு இல்லையா? பதிவு செய்க",
      welcome_back: "மீண்டும் வருக",
      create_account: "உங்கள் கணக்கை உருவாக்கவும்",
      error_email_use: "பதிவு தோல்வியடைந்தது. மின்னஞ்சல் ஏற்கனவே பயன்பாட்டில் இருக்கலாம்.",
      error_login_invalid: "உள்நுழைவு தோல்வியடைந்தது. உங்கள் நற்சான்றிதழ்களைச் சரிபார்க்கவும்.",
      error_server_unavailable: "சேவையகம் தற்காலிகமாக கிடைக்கவில்லை. உங்கள் இணையம் அல்லது உள்ளூர் ஹோஸ்ட்டைச் சரிபார்க்கவும்.",
      error_user_not_found: "இந்த மின்னஞ்சலில் எந்தக் கணக்கும் காணப்படவில்லை.",
      error_wrong_password: "தவறான கடவுச்சொல். மீண்டும் முயற்சிக்கவும்."
    },
    onboarding: {
      native_lang_title: "உங்கள் தாய்மொழியைத் தேர்ந்தெடுக்கவும்",
      native_lang_desc: "நீங்கள் கற்றுக்கொள்ள வசதியாக முழு இடைமுகமும் தேர்ந்தெடுக்கப்பட்ட மொழியில் மாற்றப்படும்.",
      target_lang_title: "நீங்கள் எந்த மொழியைக் கற்க விரும்புகிறீர்கள்?",
      target_lang_desc: "நீங்கள் படிக்க விரும்பும் இலக்கு மொழியைத் தேர்ந்தெடுக்கவும்.",
      interaction_title: "நீங்கள் எவ்வாறு தொடர்பு கொள்ள விரும்புகிறீர்கள்?",
      interaction_desc: "இந்த முறைகளுக்கு இடையே நீங்கள் எப்போது வேண்டுமானாலும் மாறலாம்.",
      assessment_title: "உங்கள் தொடக்க நிலையைக் கண்டறிவோம்",
      assessment_desc: "உங்கள் கற்றல் பாதையைத் தனிப்பயனாக்க ஒரு விரைவான தொடக்க மதிப்பீடு.",
      voice_input: "குரல் உள்ளீடு",
      voice_desc: "உங்கள் பதில்களை இயல்பாகப் பேசுங்கள்.",
      text_input: "உரை உள்ளீடு",
      text_desc: "வார்த்தைகளைத் தட்டச்சு செய்து விசைப்பலகையைப் பயன்படுத்தி செல்லவும்.",
      take_assessment: "மதிப்பீட்டுத் தேர்வை எழுதுக",
      skip_assessment: "இப்போதைக்குத் தவிர் (நிலை 1 இலிருந்து தொடங்கு)",
      next: "அடுத்து",
      back: "பின்னால்",
      finish: "தொடங்குங்கள்",
      almost_there: "கிட்டத்தட்ட முடிந்தது!",
      almost_there_desc: "உங்களைப் பற்றி இன்னும் கொஞ்சம் கூறுங்கள்.",
      enter_name: "உங்கள் பெயரை உள்ளிடவும்",
      age_group: "வயது பிரிவு",
      select_age: "உங்கள் வயது பிரிவைத் தேர்ந்தெடுக்கவும்",
      child: "குழந்தை (13 வயதுக்கு கீழ்)",
      adult: "முதிர்ந்தவர் (13 அல்லது அதற்கு மேல்)"
    },
    dashboard: {
      welcome_user: "காலை வணக்கம்",
      continue_learning: "கற்றலைத் தொடரவும்",
      streak: "தொடர் கற்றல் நாட்கள்",
      level: "தற்போதைய நிலை",
      achievements: "சாதனைகள்",
      recommended: "உங்களுக்கான பரிந்துரைக்கப்பட்ட பாடங்கள்",
      weekly_progress: "வாராந்திர முன்னேற்றம்",
      recent_activity: "சமீபத்திய செயல்பாடு",
      ai_recommendation: "AI பரிந்துரை",
      upcoming_lesson: "அடுத்த பாடம்",
      lessons_completed: "முடித்த பாடங்கள்",
      exercises_done: "செய்த பயிற்சிகள்",
      accuracy: "சராசரி துல்லியம்",
      badges_earned: "வென்ற பேட்ஜ்கள்",
      no_achievements: "இன்னும் எந்த சாதனையும் செய்யவில்லை. பேட்ஜ்களை வெல்ல பாடங்களை முடியுங்கள்!",
      today_goal: "இன்றைய இலக்கு",
      today_goal_desc: "உங்கள் தொடர் கற்றலைத் தொடர 1 பாடம் அல்லது மதிப்பீட்டை முடிக்கவும்."
    },
    handwriting: {
      title: "எழுத்து வரைபலகை",
      draw_char: "கீழே உள்ள எழுத்தை எழுதுங்கள்",
      clear: "அழி",
      check: "துல்லியத்தை சரிபார்",
      accuracy: "துல்லிய மதிப்பீடு",
      stroke_accuracy: "எழுதிய விதம் மிகவும் துல்லியமாக உள்ளது!",
      success: "சிறந்த வரைபடம்!",
      try_again: "எழுத்து பொருந்தவில்லை. மீண்டும் எழுத முயற்சிக்கவும்!"
    },
    ai: {
      title: "AI ஸ்டடி படி",
      welcome: "வணக்கம்! நான் உங்கள் AI கற்றல் தோழன். உச்சரிப்பு, இலக்கணம், பாடங்கள் அல்லது சுயவிவர அமைப்புகள் பற்றி எதையும் கேளுங்கள்!",
      placeholder: "உங்கள் கேள்வியைக் கேளுங்கள்...",
      send: "அனுப்பு",
      voice_chat: "குரல் முறை",
      doubts: "பாட சந்தேகங்களை விளக்குங்கள்",
      grammar: "இலக்கணத்தை சரிபார்க்கவும்",
      pronunciation: "உச்சரிப்பு குறிப்புகள்",
      navigation: "எவ்வாறு வழிநடத்துவது"
    }
  },
  te: {
    nav: {
      home: "హోమ్",
      features: "ఫీచర్లు",
      ai_assistant: "AI అసిస్టెంట్",
      about: "మా గురించి",
      help: "సహాయం",
      login: "లాగిన్",
      signup: "సైన్ అప్",
      dashboard: "డ్యాష్‌బోర్డ్",
      settings: "సెట్టింగులు",
      logout: "లాగ్ అవుట్",
      profile: "ప్రొఫైల్",
      learn: "నేర్చుకోండి",
      practice: "సాధన",
      assessments: "అంచనాలు",
      progress: "ప్రగతి",
      library: "లైబ్రరీ"
    },
    landing: {
      hero_title: "నేర్చుకోండి. చదవండి. ఎదగండి.",
      hero_subtitle: "మీ నేర్చుకునే వేగానికి అనుగుణంగా మారే, మిమ్మల్ని అర్థం చేసుకుని, విజయం సాధించడంలో సహాయపడే AI-ఆధారిత విద్యా సహాయకుడు.",
      start_journey: "మీ ప్రయాణాన్ని ప్రారంభించండి",
      explore_features: "ఫీచర్లను అన్వేషించండి",
      tagline: "అక్షరాస్యతను పునర్నిర్వచించడం",
      card_adaptive_title: "వ్యక్తిగతీకరించిన అభ్యాసం",
      card_adaptive_desc: "మీ ప్రస్తుత స్థాయికి అనుగుణంగా రూపొందించబడిన పాఠాలు.",
      card_multilang_title: "బహుభాషా ఇంటర్‌ఫేస్",
      card_multilang_desc: "యాప్ మొత్తాన్ని వెంటనే మీ మాతృభాషలోకి మార్చుకోండి.",
      card_voice_title: "వాయిస్ మరియు టెక్స్ట్",
      card_voice_desc: "మాట్లాడటం ద్వారా లేదా టైప్ చేయడం ద్వారా సంప్రదించండి.",
      card_buddy_title: "AI స్టడీ బడ్డీ",
      card_buddy_desc: "మీకు మార్గనిర్దేశం చేయడానికి ఎల్లప్పుడూ సిద్ధంగా ఉండే ఒక ఫ్లోటింగ్ AI సహాయకుడు."
    },
    auth: {
      email: "ఇమెయిల్ చిరునామా",
      password: "పాస్‌వర్డ్",
      confirm_password: "పాస్‌వర్డ్ నిర్ధారణ",
      full_name: "పూర్తి పేరు",
      sign_in: "సైన్ ఇన్",
      sign_up: "సైన్ అప్",
      have_account: "ఇప్పటికే ఖాతా ఉందా? లాగిన్ అవ్వండి",
      no_account: "ఖాతా లేదా? సైన్ అప్ అవ్వండి",
      welcome_back: "పునఃస్వాగతం",
      create_account: "ఖాతాను సృష్టించండి",
      error_email_use: "రిజిస్ట్రేషన్ విఫలమైంది. ఇమెయిల్ ఇప్పటికే వాడుకలో ఉండవచ్చు.",
      error_login_invalid: "లాగిన్ విఫలమైంది. దయచేసి మీ వివరాలను సరిచూసుకోండి.",
      error_server_unavailable: "సర్వర్ తాత్కాలికంగా అందుబాటులో లేదు. దయచేసి మీ ఇంటర్నెట్ లేదా లోకల్ హోస్ట్‌ను తనిఖీ చేయండి.",
      error_user_not_found: "ఈ ఇమెయిల్‌తో ఏ ఖాతా కనుగొనబడలేదు.",
      error_wrong_password: "తప్పు పాస్‌వర్డ్. దయచేసి మళ్లీ ప్రయత్నించండి."
    },
    onboarding: {
      native_lang_title: "మీ మాతృభాషను ఎంచుకోండి",
      native_lang_desc: "మీరు సులభంగా నేర్చుకోవడానికి వీలుగా మొత్తం ఇంటర్‌ఫేస్ ఈ భాషలోకి మారుతుంది.",
      target_lang_title: "మీరు ఏ భాష నేర్చుకోవాలనుకుంటున్నారు?",
      target_lang_desc: "మీరు చదవాలనుకుంటున్న లక్ష్య భాషను ఎంచుకోండి.",
      interaction_title: "మీరు ఎలా సంప్రదించాలనుకుంటున్నారు?",
      interaction_desc: "మీరు ఎప్పుడైనా ఈ విధానాల మధ్య మారవచ్చు.",
      assessment_title: "మీ ప్రారంభ స్థాయిని కనుగొందాం",
      assessment_desc: "మీ అభ్యాస ప్రణాళికను వ్యక్తిగతీకరించడానికి ఒక శీఘ్ర ప్రారంభ అంచనా.",
      voice_input: "వాయిస్ ఇన్‌పుట్",
      voice_desc: "మీ సమాధానాలను సహజంగా మాట్లాడండి.",
      text_input: "టెక్స్ట్ ఇన్‌పుట్",
      text_desc: "పదాలను టైప్ చేయండి మరియు కీబోర్డ్ ఉపయోగించి నావిగేట్ చేయండి.",
      take_assessment: "స్థాయి నిర్ధారణ పరీక్ష రాయండి",
      skip_assessment: "ఇప్పటికి వదిలేయండి (స్థాయి 1 నుండి ప్రారంభించండి)",
      next: "తరువాత",
      back: "వెనుకకు",
      finish: "ప్రారంభించండి",
      almost_there: "దాదాపు పూర్తయింది!",
      almost_there_desc: "మీ గురించి మరికొంత చెప్పండి.",
      enter_name: "మీ పేరును నమోదు చేయండి",
      age_group: "వయోపరిమితి",
      select_age: "మీ వయోపరిమితిని ఎంచుకోండి",
      child: "పిల్లవాడు (13 సంవత్సరాల లోపు)",
      adult: "వయోజనుడు (13 సంవత్సరాలు లేదా పైబడిన వారు)"
    },
    dashboard: {
      welcome_user: "శుభోదయం",
      continue_learning: "నేర్చుకోవడం కొనసాగించండి",
      streak: "నిరంతర అభ్యాస రోజులు",
      level: "ప్రస్తుత స్థాయి",
      achievements: "సాధనలు",
      recommended: "మీ కోసం సిఫార్సు చేసిన పాఠాలు",
      weekly_progress: "వారపు ప్రగతి",
      recent_activity: "ఇటీవలి కార్యాచరణ",
      ai_recommendation: "AI సిఫార్సు",
      upcoming_lesson: "తదుపరి పాఠం",
      lessons_completed: "పూర్తయిన పాఠాలు",
      exercises_done: "చేసిన వ్యాయామాలు",
      accuracy: "సగటు ఖచ్చితత్వం",
      badges_earned: "పొందిన బ్యాడ్జ్‌లు",
      no_achievements: "ఇంకా ఏ సాధనలు అన్‌లాక్ చేయబడలేదు. బ్యాడ్జ్‌లు సాధించడానికి పాఠాలు పూర్తి చేయండి!",
      today_goal: "నేటి లక్ష్యం",
      today_goal_desc: "మీ నిరంతర అభ్యాసాన్ని కొనసాగించడానికి 1 పాఠం లేదా అంచనా పూర్తి చేయండి."
    },
    handwriting: {
      title: "రాత బోర్డు",
      draw_char: "క్రింది అక్షరాన్ని రాయండి",
      clear: "తుడిచివేయి",
      check: "ఖచ్చితత్వాన్ని తనిఖీ చేయి",
      accuracy: "ఖచ్చితత్వ రేటింగ్",
      stroke_accuracy: "మీ రాత చాలా ఖచ్చితంగా ఉంది!",
      success: "అద్భుతమైన డ్రాయింగ్!",
      try_again: "అక్షరం సరిపోలలేదు. మళ్ళీ రాయడానికి ప్రయత్నించండి!"
    },
    ai: {
      title: "AI స్టడీ బడ్డీ",
      welcome: "నమస్కారం! నేను మీ AI స్టడీ బడ్డీని. ఉచ్చారణ, వ్యాకరణం, పాఠాలు లేదా ప్రొఫైల్ అమరికల గురించి నన్ను ఏదైనా అడగండి!",
      placeholder: "మీ ప్రశ్నను అడగండి...",
      send: "పంపించు",
      voice_chat: "వాయిస్ మోడ్",
      doubts: "పాఠాల సందేహాలను వివరించండి",
      grammar: "వ్యాకరణాన్ని తనిఖీ చేయండి",
      pronunciation: "ఉచ్చారణ చిట్కాలు",
      navigation: "ఎలా నావిగేట్ చేయాలి"
    }
  },
  ml: {
    nav: {
      home: "ഹോം",
      features: "സവിശേഷതകൾ",
      ai_assistant: "AI അസിസ്റ്റന്റ്",
      about: "ഞങ്ങളെക്കുറിച്ച്",
      help: "സഹായം",
      login: "ലോഗിൻ",
      signup: "സൈൻ അപ്പ്",
      dashboard: "ഡാഷ്‌ബോർഡ്",
      settings: "ക്രമീകരണങ്ങൾ",
      logout: "ലോഗ് ഔട്ട്",
      profile: "പ്രൊഫൈൽ",
      learn: "പഠിക്കുക",
      practice: "പരിശീലനം",
      assessments: "മൂല്യനിർണ്ണയം",
      progress: "പുരോഗതി",
      library: "ലൈബ്രറി"
    },
    landing: {
      hero_title: "പഠിക്കുക. വായിക്കുക. വളരുക.",
      hero_subtitle: "നിങ്ങളുടെ പഠന വേഗതയ്ക്ക് അനുസൃതമായി മാറുന്ന, നിങ്ങളെ മനസ്സിലാക്കുന്ന, വിജയിക്കാൻ സഹായിക്കുന്ന AI അധിഷ്ഠിത വിദ്യാഭ്യാസ സഹായി.",
      start_journey: "പഠനം ആരംഭിക്കുക",
      explore_features: "സവിശേഷതകൾ പരിശോധിക്കുക",
      tagline: "സാക്ഷരത പുനർനിർവചിക്കുന്നു",
      card_adaptive_title: "വ്യക്തിഗതമാക്കിയ പഠനം",
      card_adaptive_desc: "നിങ്ങളുടെ നിലവിലെ നിലവാരത്തിനനുസരിച്ച് രൂപകൽപ്പന ചെയ്ത പാഠങ്ങൾ.",
      card_multilang_title: "ബഹുഭാഷാ ഇന്റർഫേസ്",
      card_multilang_desc: "ആപ്ലിക്കേഷൻ പൂർണ്ണമായും നിങ്ങളുടെ മാതൃഭാഷയിലേക്ക് മാറ്റുക.",
      card_voice_title: "ശബ്ദവും എഴുത്തും",
      card_voice_desc: "സംസാരിച്ചോ ടൈപ്പ് ചെയ്തോ ആശയവിനിമയം നടത്താം.",
      card_buddy_title: "AI സ്റ്റഡി ബഡ്ഡി",
      card_buddy_desc: "നിങ്ങളെ നയിക്കാൻ എപ്പോഴും സന്നദ്ധനായ ഒരു ഫ്ലോട്ടിംഗ് AI സഹായി."
    },
    auth: {
      email: "ഇമെയിൽ വിലാസം",
      password: "പാസ്‌വേഡ്",
      confirm_password: "പാസ്‌വേഡ് സ്ഥിരീകരിക്കുക",
      full_name: "പൂർണ്ണമായ പേര്",
      sign_in: "ലോഗിൻ ചെയ്യുക",
      sign_up: "രജിസ്റ്റർ ചെയ്യുക",
      have_account: "ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ? ലോഗിൻ ചെയ്യുക",
      no_account: "അക്കൗണ്ട് ഇല്ലേ? രജിസ്റ്റർ ചെയ്യുക",
      welcome_back: "സ്വാഗതം",
      create_account: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
      error_email_use: "രജിസ്ട്രേഷൻ പരാജയപ്പെട്ടു. ഇമെയിൽ ഇതിനകം ഉപയോഗത്തിലായിരിക്കാം.",
      error_login_invalid: "ലോഗിൻ പരാജയപ്പെട്ടു. നിങ്ങളുടെ യൂസർനെയിമും പാസ്‌വേഡും പരിശോധിക്കുക.",
      error_server_unavailable: "സെർവർ താൽക്കാലികമായി ലഭ്യമല്ല. നിങ്ങളുടെ ഇന്റർനെറ്റ് അല്ലെങ്കിൽ ലോക്കൽ ഹോസ്റ്റ് പരിശോധിക്കുക.",
      error_user_not_found: "ഈ ഇമെയിലിൽ അക്കൗണ്ടൊന്നും കണ്ടെത്തിയില്ല.",
      error_wrong_password: "തെറ്റായ പാസ്‌വേഡ്. ദയവായി വീണ്ടും ശ്രമിക്കുക."
    },
    onboarding: {
      native_lang_title: "നിങ്ങളുടെ മാതൃഭാഷ തിരഞ്ഞെടുക്കുക",
      native_lang_desc: "നിങ്ങൾക്ക് എളുപ്പത്തിൽ പഠിക്കാൻ ഈ ഭാഷയിലേക്ക് ഇന്റർഫേസ് മാറും.",
      target_lang_title: "ഏത് ഭാഷയാണ് നിങ്ങൾ പഠിക്കാൻ ആഗ്രഹിക്കുന്നത്?",
      target_lang_desc: "നിങ്ങൾ പഠിക്കാൻ ആഗ്രഹിക്കുന്ന ലക്ഷ്യഭാഷ തിരഞ്ഞെടുക്കുക.",
      interaction_title: "എങ്ങനെ ആശയവിനിമയം നടത്താനാണ് താല്പര്യം?",
      interaction_desc: "നിങ്ങൾക്ക് എപ്പോൾ വേണമെങ്കിലും ഈ രീതികൾ മാറ്റാം.",
      assessment_title: "നിങ്ങളുടെ പ്രവേശന നില കണ്ടെത്താം",
      assessment_desc: "നിങ്ങളുടെ പഠനപദ്ധതി ക്രമീകരിക്കുന്നതിനുള്ള ഒരു ദ്രുത നിലവാര പരിശോധന.",
      voice_input: "ശബ്ദ ഇൻപുട്ട്",
      voice_desc: "നിങ്ങളുടെ ഉത്തരങ്ങൾ സ്വാഭാവികമായി സംസാരിക്കുക.",
      text_input: "ടൈപ്പ് ഇൻപുട്ട്",
      text_desc: "വാക്കുകൾ ടൈപ്പ് ചെയ്യുക, കീബോർഡ് ഉപയോഗിച്ച് നിയന്ത്രിക്കുക.",
      take_assessment: "പ്രവേശന പരീക്ഷ എഴുതുക",
      skip_assessment: "ഇപ്പോഴത്തേക്ക് ഒഴിവാക്കുക (ലെവൽ 1 മുതൽ തുടങ്ങുക)",
      next: "അടുത്തത്",
      back: "പിന്നിലേക്ക്",
      finish: "ആരംഭിക്കുക",
      almost_there: "ഏകദേശം പൂർത്തിയായി!",
      almost_there_desc: "നിങ്ങളെക്കുറിച്ച് കുറച്ചുകൂടി വിവരങ്ങൾ നൽകുക.",
      enter_name: "പേര് നൽകുക",
      age_group: "പ്രായപരിധി",
      select_age: "പ്രായപരിധി തിരഞ്ഞെടുക്കുക",
      child: "കുട്ടി (13 വയസ്സിന് താഴെ)",
      adult: "മുതിർന്നയാൾ (13 വയസ്സോ അതിൽ കൂടുതലോ)"
    },
    dashboard: {
      welcome_user: "സുപ്രഭാതം",
      continue_learning: "പഠനം തുടരുക",
      streak: "തുടർച്ചയായ പഠന ദിവസങ്ങൾ",
      level: "നിലവിലെ ലെവൽ",
      achievements: "നേട്ടങ്ങൾ",
      recommended: "നിങ്ങൾക്കായി ശുപാർശ ചെയ്യുന്ന പാഠങ്ങൾ",
      weekly_progress: "വാരഫല പുരോഗതി",
      recent_activity: "സമീപകാല പ്രവർത്തനങ്ങൾ",
      ai_recommendation: "AI ശുപാർശ",
      upcoming_lesson: "അടുത്ത പാഠം",
      lessons_completed: "പൂർത്തിയാക്കിയ പാഠങ്ങൾ",
      exercises_done: "ചെയ്ത പരിശീലനങ്ങൾ",
      accuracy: "ശരാശരി കൃത്യത",
      badges_earned: "നേടിയ ബാഡ്ജുകൾ",
      no_achievements: "നേട്ടങ്ങളൊന്നും ഇതുവരെ അൺലോക്ക് ചെയ്തിട്ടില്ല. ബാഡ്ജുകൾ നേടാൻ പാഠങ്ങൾ പൂർത്തിയാക്കുക!",
      today_goal: "ഇന്നത്തെ ലക്ഷ്യം",
      today_goal_desc: "തുടർച്ചയായ പഠനം നിലനിർത്താൻ 1 പാഠം അല്ലെങ്കിൽ പരീക്ഷ പൂർത്തിയാക്കുക."
    },
    handwriting: {
      title: "എഴുത്തു പലക",
      draw_char: "താഴെ കാണുന്ന അക്ഷരം എഴുതുക",
      clear: "മായ്ക്കുക",
      check: "കൃത്യത പരിശോധിക്കുക",
      accuracy: "കൃത്യത റേറ്റിംഗ്",
      stroke_accuracy: "എഴുത്ത് വളരെ കൃത്യമാണ്!",
      success: "മികച്ച ഡ്രോയിംഗ്!",
      try_again: "അക്ഷരം പൊരുത്തപ്പെടുന്നില്ല. വീണ്ടും എഴുതാൻ ശ്രമിക്കുക!"
    },
    ai: {
      title: "AI സ്റ്റഡി ബഡ്ഡി",
      welcome: "ഹലോ! ഞാൻ നിങ്ങളുടെ AI പഠന സഹായിയാണ്. ഉച്ചാരണം, വ്യാകരണം, പാഠങ്ങൾ അല്ലെങ്കിൽ പ്രൊഫൈൽ ക്രമീകരണങ്ങൾ എന്നിവയെക്കുറിച്ച് എന്ത് വേണമെങ്കിലും ചോദിക്കാം!",
      placeholder: "ചോദ്യം ചോദിക്കുക...",
      send: "അയക്കുക",
      voice_chat: "ശബ്ദ മോഡ്",
      doubts: "പാഠങ്ങളിലെ സംശയങ്ങൾ വിശദീകരിക്കുക",
      grammar: "വ്യാകരണം പരിശോധിക്കുക",
      pronunciation: "ഉച്ചാരണ നുറുങ്ങുകൾ",
      navigation: "എങ്ങനെ നാവിഗേറ്റ് ചെയ്യാം"
    }
  },
  kn: {
    nav: {
      home: "ಮುಖಪುಟ",
      features: "ವೈಶಿಷ್ಟ್ಯಗಳು",
      ai_assistant: "AI ಸಹಾಯಕ",
      about: "ನಮ್ಮ ಬಗ್ಗೆ",
      help: "ಸಹಾಯ",
      login: "ಲಾಗಿನ್",
      signup: "ಸೈನ್ ಅಪ್",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
      logout: "ಲಾಗ್ ಔಟ್",
      profile: "ಪ್ರೊಫೈಲ್",
      learn: "ಕಲಿಯಿರಿ",
      practice: "ಅಭ್ಯಾಸ",
      assessments: "ಮೌಲ್ಯಮಾಪನಗಳು",
      progress: "ಪ್ರಗತಿ",
      library: "ಲೈಬ್ರರಿ"
    },
    landing: {
      hero_title: "ಕಲಿಯಿರಿ. ಓದಿ. ಬೆಳೆಯಿರಿ.",
      hero_subtitle: "ನಿಮ್ಮ ಕಲಿಕೆಯ ವೇಗಕ್ಕೆ ತಕ್ಕಂತೆ ಬದಲಾಗುವ, ನಿಮ್ಮನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ, ಯಶಸ್ಸಿಗೆ ಸಹಾಯ ಮಾಡುವ AI ಚಾಲಿತ ಶೈಕ್ಷಣಿಕ ಸಹಾಯಕ.",
      start_journey: "ಕಲಿಕೆ ಪ್ರಾರಂಭಿಸಿ",
      explore_features: "ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      tagline: "ಅಕ್ಷರಜ್ಞಾನದ ಹೊಸ ವ್ಯಾಖ್ಯಾನ",
      card_adaptive_title: "ವೈಯಕ್ತಿಕ ಕಲಿಕೆ",
      card_adaptive_desc: "ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಮಟ್ಟಕ್ಕೆ ತಕ್ಕಂತೆ ಸಿದ್ಧಪಡಿಸಿದ ಪಾಠಗಳು.",
      card_multilang_title: "ಬಹುಭಾಷಾ ಇಂಟರ್‌ಫೇಸ್",
      card_multilang_desc: "ಇಡೀ ಆಪ್ ಅನ್ನು ತಕ್ಷಣವೇ ನಿಮ್ಮ ಮಾತೃಭಾಷೆಗೆ ಬದಲಾಯಿಸಿಕೊಳ್ಳಿ.",
      card_voice_title: "ಧ್ವನಿ ಮತ್ತು ಬರಹ",
      card_voice_desc: "ಮಾತನಾಡುವ ಮೂಲಕ ಅಥವಾ ಟೈಪ್ ಮಾಡುವ ಮೂಲಕ ಸಂವಹನ ಮಾಡಿ.",
      card_buddy_title: "AI ಸ್ಟಡಿ ಬಡ್ಡಿ",
      card_buddy_desc: "ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡಲು ಸದಾ ಸಿದ್ಧವಿರುವ ಫ್ಲೋಟಿಂಗ್ AI ಸಹಾಯಕ."
    },
    auth: {
      email: "ಇಮೇಲ್ ವಿಳಾಸ",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      confirm_password: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಣ",
      full_name: "ಪೂರ್ಣ ಹೆಸರು",
      sign_in: "ಸೈನ್ ಇನ್",
      sign_up: "ಸೈನ್ ಅಪ್",
      have_account: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ಲಾಗಿನ್ ಮಾಡಿ",
      no_account: "ಖಾತೆ ಇಲ್ಲವೇ? ಸೈನ್ ಅಪ್ ಮಾಡಿ",
      welcome_back: "ಸ್ವಾಗತ",
      create_account: "ಖಾತೆಯನ್ನು ರಚಿಸಿ",
      error_email_use: "ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ. ಇಮೇಲ್ ಈಗಾಗಲೇ ಬಳಕೆಯಲ್ಲಿರಬಹುದು.",
      error_login_invalid: "ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
      error_server_unavailable: "ಸರ್ವರ್ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಅಥವಾ ಲೋಕಲ್ ಹೋಸ್ಟ್ ಪರಿಶೀಲಿಸಿ.",
      error_user_not_found: "ಈ ಇಮೇಲ್‌ನೊಂದಿಗೆ ಯಾವುದೇ ಖಾತೆ ಕಂಡುಬಂದಿಲ್ಲ.",
      error_wrong_password: "ತಪ್ಪು ಪಾಸ್ವರ್ಡ್. ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ."
    },
    onboarding: {
      native_lang_title: "ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯನ್ನು ಆರಿಸಿ",
      native_lang_desc: "ಕಲಿಯಲು ಅನುಕೂಲವಾಗುವಂತೆ ಇಡೀ ಇಂಟರ್‌ಫೇಸ್ ಈ ಭಾಷೆಗೆ ಬದಲಾಗುತ್ತದೆ.",
      target_lang_title: "ನೀವು ಯಾವ ಭಾಷೆಯನ್ನು ಕಲಿಯಲು ಬಯಸುತ್ತೀರಿ?",
      target_lang_desc: "ನೀವು ಓದಲಿಚ್ಛಿಸುವ ಗುರಿ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
      interaction_title: "ನೀವು ಹೇಗೆ ಸಂವಹನ ನಡೆಸಲು ಬಯಸುತ್ತೀರಿ?",
      interaction_desc: "ನೀವು ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಈ ವಿಧಾನಗಳ ನಡುವೆ ಬದಲಾಯಿಸಬಹುದು.",
      assessment_title: "ನಿಮ್ಮ ಆರಂಭಿಕ ಮಟ್ಟವನ್ನು ಕಂಡುಹಿಡಿಯೋಣ",
      assessment_desc: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಯೋಜನೆಯನ್ನು ವೈಯಕ್ತೀಕರಿಸಲು ಒಂದು ತ್ವರಿತ ಆರಂಭಿಕ ಮೌಲ್ಯಮಾಪನ.",
      voice_input: "ಧ್ವನಿ ಇನ್‌ಪುಟ್",
      voice_desc: "ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಸಹಜವಾಗಿ ಮಾತನಾಡಿ.",
      text_input: "ಟೈಪ್ ಇನ್‌ಪುಟ್",
      text_desc: "ಪದಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ ಮತ್ತು ಕೀಬೋರ್ಡ್ ಬಳಸಿ ನ್ಯಾವಿಗೇಟ್ ಮಾಡಿ.",
      take_assessment: "ಮೌಲ್ಯಮಾಪನ ಪರೀಕ್ಷೆ ತೆಗೆದುಕೊಳ್ಳಿ",
      skip_assessment: "ಸದ್ಯಕ್ಕೆ ಬೇಡ (ಹಂತ 1 ರಿಂದ ಪ್ರಾರಂಭಿಸಿ)",
      next: "ಮುಂದೆ",
      back: "ಹಿಂದೆ",
      finish: "ಪ್ರಾರಂಭಿಸಿ",
      almost_there: "ಬಹುತೇಕ ಪೂರ್ಣಗೊಂಡಿದೆ!",
      almost_there_desc: "ನಿಮ್ಮ ಬಗ್ಗೆ ಇನ್ನಷ್ಟು ತಿಳಿಸಿ.",
      enter_name: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      age_group: "ವಯೋಮಾನ",
      select_age: "ನಿಮ್ಮ ವಯೋಮಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      child: "ಮಗು (13 ವರ್ಷದ ಒಳಗಿನವರು)",
      adult: "ವಯಸ್ಕರು (13 ವರ್ಷ ಅಥವಾ ಮೇಲ್ಪಟ್ಟವರು)"
    },
    dashboard: {
      welcome_user: "ಶುಭೋದಯ",
      continue_learning: "ಕಲಿಕೆಯನ್ನು ಮುಂದುವರೆಸಿ",
      streak: "ಸತತ ಕಲಿಕೆಯ ದಿನಗಳು",
      level: "ಪ್ರಸ್ತುತ ಹಂತ",
      achievements: "ಸಾಧನೆಗಳು",
      recommended: "ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಿದ ಪಾಠಗಳು",
      weekly_progress: "ವಾರದ ಪ್ರಗತಿ",
      recent_activity: "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ",
      ai_recommendation: "AI ಶಿಫಾರಸು",
      upcoming_lesson: "ಮುಂದಿನ ಪಾಠ",
      lessons_completed: "ಪೂರ್ಣಗೊಂಡ ಪಾಠಗಳು",
      exercises_done: "ಮಾಡಿದ ಅಭ್ಯಾಸಗಳು",
      accuracy: "ಸರಾಸರಿ ನಿಖರತೆ",
      badges_earned: "ಗಳಿಸಿದ ಬ್ಯಾಡ್ಜ್‌ಗಳು",
      no_achievements: "ಇನ್ನೂ ಯಾವುದೇ ಸಾಧನೆಗಳು ಅನ್‌ಲಾಕ್ ಆಗಿಲ್ಲ. ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಗಳಿಸಲು ಪಾಠಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ!",
      today_goal: "ಇಂದಿನ ಗುರಿ",
      today_goal_desc: "ನಿಮ್ಮ ಸತತ ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಲು 1 ಪಾಠ ಅಥವಾ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ."
    },
    handwriting: {
      title: "ಬರವಣಿಗೆ ಬೋರ್ಡ್",
      draw_char: "ಕೆಳಗಿನ ಅಕ್ಷರವನ್ನು ಬರೆಯಿರಿ",
      clear: "ಅಳಿಸು",
      check: "ನಿಖರತೆ ಪರಿಶೀಲಿಸಿ",
      accuracy: "ನಿಖರತೆಯ ರೇಟಿಂಗ್",
      stroke_accuracy: "ನಿಮ್ಮ ಬರಹವು ತುಂಬಾ ನಿಖರವಾಗಿದೆ!",
      success: "ಅದ್ಭುತ ರೇಖಾಚಿತ್ರ!",
      try_again: "ಅಕ್ಷರ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ಮತ್ತೊಮ್ಮೆ ಬರೆಯಲು ಪ್ರಯತ್ನಿಸಿ!"
    },
    ai: {
      title: "AI ಸ್ಟಡಿ ಬಡ್ಡಿ",
      welcome: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಕಲಿಕೆಯ ಗೆಳೆಯ. ಉಚ್ಚಾರಣೆ, ವ್ಯಾಕರಣ, ಪಾಠಗಳು ಅಥವಾ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ!",
      placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ...",
      send: "ಕಳುಹಿಸಿ",
      voice_chat: "ಧ್ವನಿ ಮೋಡ್",
      doubts: "ಪಾಠಗಳ ಸಂಶಯಗಳನ್ನು ವಿವರಿಸಿ",
      grammar: "ವ್ಯಾಕರಣವನ್ನು ಪರಿಶೀಲಿಸಿ",
      pronunciation: "ಉಚ್ಚಾರಣೆಯ ಸಲಹೆಗಳು",
      navigation: "ಹೇಗೆ ನ್ಯಾವಿಗೇಟ್ ಮಾಡುವುದು"
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      features: "المميزات",
      ai_assistant: "مساعد الذكاء الاصطناعي",
      about: "من نحن",
      help: "المساعدة",
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      dashboard: "لوحة التحكم",
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      profile: "الملف الشخصي",
      learn: "تعلم",
      practice: "تمرين",
      assessments: "تقييمات",
      progress: "التقدم",
      library: "المكتبة"
    },
    landing: {
      hero_title: "تعلم. اقرأ. تميز واصعد.",
      hero_subtitle: "مساعد قراءة وكتابة مدعوم بالذكاء الاصطناعي يتكيف مع وتيرتك، ويفهمك، ويقودك للنجاح.",
      start_journey: "ابدأ رحلتك المعرفية",
      explore_features: "استكشف المميزات",
      tagline: "إعادة تعريف التعليم بالقراءة والكتابة",
      card_adaptive_title: "تعلم مخصص لك",
      card_adaptive_desc: "دروس تفاعلية مصممة خصيصاً لتناسب مستواك الحالي تماماً.",
      card_multilang_title: "واجهة متعددة اللغات",
      card_multilang_desc: "ترجم كامل واجهة التطبيق فورياً وديناميكياً إلى لغتك الأم.",
      card_voice_title: "الصوت والنص",
      card_voice_desc: "تفاعل وتحدث بطلاقة أو استخدم الإدخال النصي التقليدي.",
      card_buddy_title: "صديق الدراسة الذكي",
      card_buddy_desc: "مساعد طائر ذكي مستعد دائماً لإرشادك وتعليمك في أي وقت."
    },
    auth: {
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirm_password: "تأكيد كلمة المرور",
      full_name: "الاسم الكامل",
      sign_in: "دخول",
      sign_up: "تسجيل",
      have_account: "لديك حساب بالفعل؟ سجل دخولك",
      no_account: "ليس لديك حساب؟ أنشئ حساباً الآن",
      welcome_back: "أهلاً بك مجدداً",
      create_account: "أنشئ حسابك الخاص",
      error_email_use: "فشل التسجيل. قد يكون البريد الإلكتروني مستخدماً بالفعل.",
      error_login_invalid: "فشل تسجيل الدخول. يرجى التحقق من بيانات الاعتماد الخاصة بك.",
      error_server_unavailable: "الخادم غير متاح مؤقتًا. يرجى التحقق من اتصالك بالإنترنت أو الخادم المحلي.",
      error_user_not_found: "لم يتم العثور على حساب بهذا البريد الإلكتروني.",
      error_wrong_password: "كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى."
    },
    onboarding: {
      native_lang_title: "اختر لغتك الأم",
      native_lang_desc: "سيقوم هذا بترجمة كامل واجهة المنصة لمساعدتك على التعلم السلس.",
      target_lang_title: "ما هي اللغة التي تود تعلمها؟",
      target_lang_desc: "اختر اللغة المستهدفة التي ترغب في دراستها وفهمها.",
      interaction_title: "كيف تفضل التفاعل مع المنصة؟",
      interaction_desc: "يمكنك التحويل وتغيير هذه الأنماط في أي وقت لاحق.",
      assessment_title: "لنكتشف مستواك الحالي",
      assessment_desc: "تقييم تشخيصي سريع لتصميم خريطة التعلم المخصصة لك.",
      voice_input: "الإدخال الصوتي",
      voice_desc: "تحدث بإجاباتك وأوامرك بشكل طبيعي وتلقائي.",
      text_input: "الإدخال النصي",
      text_desc: "اكتب الكلمات وتنقل باستخدام لوحة المفاتيح.",
      take_assessment: "ابدأ اختبار تحديد المستوى",
      skip_assessment: "تخطي الاختبار الآن (ابدأ من المستوى 1)",
      next: "التالي",
      back: "السابق",
      finish: "ابدأ الآن",
      almost_there: "أوشكنا على الانتهاء!",
      almost_there_desc: "أخبرنا بالقليل عن نفسك.",
      enter_name: "أدخل اسمك هنا",
      age_group: "الفئة العمرية",
      select_age: "اختر فئتك العمرية",
      child: "طفل (أقل من 13 سنة)",
      adult: "بالغ (13 سنة فما فوق)"
    },
    dashboard: {
      welcome_user: "صباح الخير",
      continue_learning: "مواصلة التعلم والتقدم",
      streak: "حماس الدراسة اليومي",
      level: "المستوى الحالي",
      achievements: "الإنجازات المكتسبة",
      recommended: "دروس مقترحة ومخصصة لك",
      weekly_progress: "معدل التقدم الأسبوعي",
      recent_activity: "آخر الأنشطة والتمارين",
      ai_recommendation: "توصية الذكاء الاصطناعي",
      upcoming_lesson: "الدرس القادم",
      lessons_completed: "الدروس المنجزة",
      exercises_done: "التمارين المحلولة",
      accuracy: "متوسط الدقة والدرجات",
      badges_earned: "الأوسمة وال badges",
      no_achievements: "لا توجد أوسمة مفتوحة بعد. أكمل بعض الدروس للحصول على وسامك الأول!",
      today_goal: "هدف اليوم",
      today_goal_desc: "أكمل درساً واحداً أو تقييماً للحفاظ على تقدمك اليومي متصلاً."
    },
    handwriting: {
      title: "لوحة الكتابة اليدوية",
      draw_char: "ارسم الرمز أو الحرف أدناه",
      clear: "مسح اللوحة",
      check: "التحقق من الدقة",
      accuracy: "معدل دقة الرسم",
      stroke_accuracy: "دقة رسمك ورسم المسارات ممتازة جداً!",
      success: "رسم رائع ومطابق!",
      try_again: "الرسم غير مطابق تماماً. حاول التتبع والكتابة مجدداً!"
    },
    ai: {
      title: "المساعد الدراسي الذكي",
      welcome: "مرحباً بك! أنا صديقك ومساعدك الدراسي الذكي. اسألني عن أي استفسار يخص النطق، القواعد، الدروس، أو إعداد الحساب!",
      placeholder: "اكتب سؤالك هنا...",
      send: "إرسال",
      voice_chat: "الوضع الصوتي",
      doubts: "شرح النقاط الصعبة بالدرس",
      grammar: "التحقق من صحة القواعد",
      pronunciation: "نصائح وإرشادات النطق السليم",
      navigation: "كيفية استخدام وتصفح المنصة"
    }
  },
  es: {
    nav: {
      home: "Inicio",
      features: "Características",
      ai_assistant: "Asistente AI",
      about: "Nosotros",
      help: "Ayuda",
      login: "Iniciar Sesión",
      signup: "Registrarse",
      dashboard: "Tablero",
      settings: "Ajustes",
      logout: "Cerrar Sesión",
      profile: "Perfil",
      learn: "Aprender",
      practice: "Practicar",
      assessments: "Evaluaciones",
      progress: "Progreso",
      library: "Biblioteca"
    },
    landing: {
      hero_title: "Aprende. Lee. Ve más allá.",
      hero_subtitle: "Un asistente de alfabetización impulsado por inteligencia artificial que se adapta a tu ritmo, te comprende y te ayuda a triunfar.",
      start_journey: "Comienza tu Viaje",
      explore_features: "Ver Características",
      tagline: "REDEFINIENDO LA ALFABETIZACIÓN",
      card_adaptive_title: "Aprendizaje Adaptativo",
      card_adaptive_desc: "Lecciones adaptadas exactamente a tu nivel de progreso actual.",
      card_multilang_title: "Interfaz Multilingüe",
      card_multilang_desc: "Traduce toda la aplicación dinámicamente a tu idioma nativo.",
      card_voice_title: "Voz y Texto",
      card_voice_desc: "Interactúa usando voz hablada o entrada de texto tradicional.",
      card_buddy_title: "Compañero de Estudio AI",
      card_buddy_desc: "Un asistente virtual flotante siempre listo para guiarte y darte tutoría."
    },
    auth: {
      email: "Correo Electrónico",
      password: "Contraseña",
      confirm_password: "Confirmar Contraseña",
      full_name: "Nombre Completo",
      sign_in: "Entrar",
      sign_up: "Registrarse",
      have_account: "¿Ya tienes cuenta? Iniciar Sesión",
      no_account: "¿No tienes cuenta? Registrarse",
      welcome_back: "Bienvenido",
      create_account: "Crea tu Cuenta",
      error_email_use: "Error en el registro. El correo electrónico ya podría estar en uso.",
      error_login_invalid: "Error de inicio de sesión. Por favor verifique sus credenciales.",
      error_server_unavailable: "El servidor no está disponible temporalmente. Por favor verifique su conexión o host local.",
      error_user_not_found: "No se encontró ninguna cuenta con este correo electrónico.",
      error_wrong_password: "Contraseña incorrecta. Por favor intente de nuevo."
    },
    onboarding: {
      native_lang_title: "Elige tu idioma nativo",
      native_lang_desc: "Esto traducirá toda la interfaz de la plataforma para ayudarte a aprender mejor.",
      target_lang_title: "¿Qué idioma deseas aprender?",
      target_lang_desc: "Elige el idioma objetivo que deseas estudiar y dominar.",
      interaction_title: "¿Cómo te gustaría interactuar?",
      interaction_desc: "Puedes cambiar entre estos modos de entrada en cualquier momento.",
      assessment_title: "Descubramos tu nivel inicial",
      assessment_desc: "Una evaluación de colocación rápida para personalizar tu ruta de aprendizaje.",
      voice_input: "Entrada de Voz",
      voice_desc: "Habla tus respuestas y comandos de forma natural.",
      text_input: "Entrada Escrita",
      text_desc: "Escribe palabras y navega utilizando el teclado.",
      take_assessment: "Tomar Prueba de Nivel",
      skip_assessment: "Saltar por ahora (Comenzar en Nivel 1)",
      next: "Siguiente",
      back: "Atrás",
      finish: "Comenzar",
      almost_there: "¡Casi listo!",
      almost_there_desc: "Cuéntanos un poco más sobre ti.",
      enter_name: "Escribe tu nombre",
      age_group: "Grupo de Edad",
      select_age: "Selecciona tu rango de edad",
      child: "Niño (menor de 13 años)",
      adult: "Adulto (13 años o mayor)"
    },
    dashboard: {
      welcome_user: "Buenos días",
      continue_learning: "Continuar Aprendiendo",
      streak: "Racha de Aprendizaje",
      level: "Nivel Actual",
      achievements: "Logros Obtenidos",
      recommended: "Lecciones Recomendadas",
      weekly_progress: "Progreso Semanal",
      recent_activity: "Actividad Reciente",
      ai_recommendation: "Recomendación AI",
      upcoming_lesson: "Próxima Lección",
      lessons_completed: "Lecciones Completadas",
      exercises_done: "Ejercicios Realizados",
      accuracy: "Precisión Promedio",
      badges_earned: "Insignias Ganadas",
      no_achievements: "Aún no has desbloqueado logros. ¡Completa lecciones para ganar insignias!",
      today_goal: "Meta de Hoy",
      today_goal_desc: "Completa 1 lección o evaluación para mantener tu racha activa."
    },
    handwriting: {
      title: "Lienzo de Escritura",
      draw_char: "Dibuja el carácter a continuación",
      clear: "Limpiar Lienzo",
      check: "Verificar Precisión",
      accuracy: "Calificación de Precisión",
      stroke_accuracy: "¡La precisión del trazo se ve excelente!",
      success: "¡Dibujo excelente!",
      try_again: "El trazo no coincide. ¡Intenta trazar de nuevo!"
    },
    ai: {
      title: "Tutor AI de Estudio",
      welcome: "¡Hola! Soy tu tutor AI de estudio. Pregúntame lo que sea sobre pronunciación, gramática, lecciones o configuración de tu cuenta.",
      placeholder: "Haz tu pregunta...",
      send: "Enviar",
      voice_chat: "Modo de Voz",
      doubts: "Explicar dudas de la lección",
      grammar: "Verificar gramática",
      pronunciation: "Consejos de pronunciación",
      navigation: "Cómo navegar la plataforma"
    }
  },
  de: {
    nav: {
      home: "Startseite",
      features: "Funktionen",
      ai_assistant: "KI-Assistent",
      about: "Über uns",
      help: "Hilfe",
      login: "Anmelden",
      signup: "Registrieren",
      dashboard: "Dashboard",
      settings: "Einstellungen",
      logout: "Abmelden",
      profile: "Profil",
      learn: "Lernen",
      practice: "Üben",
      assessments: "Bewertungen",
      progress: "Fortschritt",
      library: "Bibliothek"
    },
    landing: {
      hero_title: "Lernen. Lesen. Über sich hinauswachsen.",
      hero_subtitle: "Ein KI-gestützter Leseassistent, der sich Ihrem Tempo anpasst, Sie versteht und Ihnen hilft, erfolgreich zu sein.",
      start_journey: "Reise beginnen",
      explore_features: "Funktionen erkunden",
      tagline: "LITERASIE NEU DEFINIERT",
      card_adaptive_title: "Personalisiertes Lernen",
      card_adaptive_desc: "Adaptive Lektionen, genau auf Ihr aktuelles Niveau zugeschnitten.",
      card_multilang_title: "Mehrsprachige Benutzeroberfläche",
      card_multilang_desc: "Übersetzen Sie die gesamte App dynamisch in Ihre Muttersprache.",
      card_voice_title: "Sprache & Text",
      card_voice_desc: "Interagieren Sie mit gesprochenen Worten oder traditioneller Texteingabe.",
      card_buddy_title: "KI-Lernpartner",
      card_buddy_desc: "Ein schwebender KI-Assistent, der immer bereit ist, Sie anzuleiten und zu unterrichten."
    },
    auth: {
      email: "E-Mail-Adresse",
      password: "Passwort",
      confirm_password: "Passwort bestätigen",
      full_name: "Vollständiger Name",
      sign_in: "Anmelden",
      sign_up: "Registrieren",
      have_account: "Haben Sie bereits ein Konto? Anmelden",
      no_account: "Haben Sie noch kein Konto? Registrieren",
      welcome_back: "Willkommen zurück",
      create_account: "Konto erstellen",
      error_email_use: "Registrierung fehlgeschlagen. Die E-Mail-Adresse wird möglicherweise bereits verwendet.",
      error_login_invalid: "Anmeldung fehlgeschlagen. Bitte überprüfen Sie Ihre Anmeldedaten.",
      error_server_unavailable: "Der Server ist vorübergehend nicht verfügbar. Bitte überprüfen Sie Ihre Internetverbindung oder den lokalen Host.",
      error_user_not_found: "Konto mit dieser E-Mail-Adresse nicht gefunden.",
      error_wrong_password: "Falsches Passwort. Bitte versuchen Sie es erneut."
    },
    onboarding: {
      native_lang_title: "Wählen Sie Ihre Muttersprache",
      native_lang_desc: "Dadurch wird die gesamte Benutzeroberfläche der Plattform übersetzt, um Ihnen beim Lernen zu helfen.",
      target_lang_title: "Welche Sprache möchten Sie lernen?",
      target_lang_desc: "Wählen Sie die Zielsprache aus, die Sie lernen möchten.",
      interaction_title: "Wie möchten Sie interagieren?",
      interaction_desc: "Sie können jederzeit zwischen diesen Modi wechseln.",
      assessment_title: "Lassen Sie uns Ihr Startniveau finden",
      assessment_desc: "Eine schnelle Einstufungsbewertung zur Personalisierung Ihres Lernwegs.",
      voice_input: "Spracheeingabe",
      voice_desc: "Sprechen Sie Ihre Antworten und Befehle ganz natürlich.",
      text_input: "Texteingabe",
      text_desc: "Geben Sie Wörter ein und navigieren Sie mit der Tastatur.",
      take_assessment: "Einstufungstest machen",
      skip_assessment: "Vorerst überspringen (Bei Stufe 1 beginnen)",
      next: "Weiter",
      back: "Zurück",
      finish: "Loslegen",
      almost_there: "Fast geschafft!",
      almost_there_desc: "Erzählen Sie uns etwas mehr über sich.",
      enter_name: "Geben Sie Ihren Namen ein",
      age_group: "Altersgruppe",
      select_age: "Wählen Sie Ihre Altersgruppe",
      child: "Kind (unter 13)",
      adult: "Erwachsener (13 oder älter)"
    },
    dashboard: {
      welcome_user: "Guten Morgen",
      continue_learning: "Lernen fortsetzen",
      streak: "Lernserie",
      level: "Aktuelles Niveau",
      achievements: "Erfolge",
      recommended: "Für Sie empfohlen",
      weekly_progress: "Wöchentlicher Fortschritt",
      recent_activity: "Letzte Aktivität",
      ai_recommendation: "KI-Empfehlung",
      upcoming_lesson: "Nächste Lektion",
      lessons_completed: "Abgeschlossene Lektionen",
      exercises_done: "Durchgeführte Übungen",
      accuracy: "Durchschnittliche Genauigkeit",
      badges_earned: "Erhaltene Abzeichen",
      no_achievements: "Noch keine Erfolge freigeschaltet. Schließen Sie Lektionen ab, um Abzeichen zu verdienen!",
      today_goal: "Heutiges Ziel",
      today_goal_desc: "Schließen Sie 1 Lektion oder Bewertung ab, um Ihre Lernserie zu verlängern."
    },
    handwriting: {
      title: "Schreibfläche",
      draw_char: "Zeichnen Sie das Zeichen unten",
      clear: "Fläche löschen",
      check: "Genauigkeit prüfen",
      accuracy: "Genauigkeitsbewertung",
      stroke_accuracy: "Strichgenauigkeit sieht hervorragend aus!",
      success: "Hervorragende Zeichnung!",
      try_again: "Zeichnung stimmt nicht überein. Versuchen Sie noch einmal zu zeichnen!"
    },
    ai: {
      title: "KI-Lernpartner",
      welcome: "Hallo! Ich bin dein KI-Lernpartner. Frag mich alles über Aussprache, Grammatik, Lektionen oder die Profileinrichtung!",
      placeholder: "Frag mich etwas...",
      send: "Senden",
      voice_chat: "Sprachmodus",
      doubts: "Lektionsfragen erklären",
      grammar: "Grammatik prüfen",
      pronunciation: "Aussprachetipps",
      navigation: "Wie man navigiert"
    }
  }
};
