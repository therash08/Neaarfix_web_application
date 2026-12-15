import type { TranslationPair } from "../types";

export const LANDING_TRANSLATIONS = {
  // Hero Section
  heroLocationBadge: {
    en: "Serving Sylhet City",
    bn: "সিলেট শহরের জন্য",
  },
  heroHeadlineLine1: {
    en: "Your Home.",
    bn: "আপনার ঘর।",
  },
  heroHeadlineLine2: {
    en: "Our Expertise.",
    bn: "আমাদের দক্ষতা।",
  },
  heroDescription: {
    en: "From AC servicing and electrical repairs to plumbing and home cleaning, find the right service for your home in Sylhet.",
    bn: "এসি সার্ভিসিং, বৈদ্যুতিক মেরামত, প্লাম্বিং থেকে ঘর পরিষ্কার — সিলেটে আপনার ঘরের জন্য প্রয়োজনীয় সেবা খুঁজে নিন।",
  },
  heroPrimaryCta: {
    en: "Explore Services",
    bn: "সেবা খুঁজুন",
  },
  heroSecondaryCta: {
    en: "How It Works",
    bn: "কীভাবে কাজ করে",
  },
  heroShortcutsLabel: {
    en: "Popular searches:",
    bn: "জনপ্রিয় অনুসন্ধান:",
  },
  heroPhotoCaptionMain: {
    en: "Electrical & Switchboard Care",
    bn: "বৈদ্যুতিক ও সুইচবোর্ড সেবা",
  },
  heroPhotoCaptionAc: {
    en: "AC Servicing",
    bn: "এসি সার্ভিসিং",
  },
  heroPhotoCaptionClean: {
    en: "Home Cleaning",
    bn: "বাসাবাড়ি পরিষ্কার",
  },

  // Smart Service Search
  searchPlaceholder: {
    en: "What service do you need?",
    bn: "আপনার কী সেবা প্রয়োজন?",
  },
  searchButton: {
    en: "Search",
    bn: "খুঁজুন",
  },
  searchClear: {
    en: "Clear search",
    bn: "মুছুন",
  },
  searchSuggestionsHeading: {
    en: "Matching services & shortcuts",
    bn: "মিল পাওয়া সেবা ও শর্টকাট",
  },
  searchNoResults: {
    en: "No matching service found. Try AC servicing, fan repair, or plumbing.",
    bn: "কোনো সেবা পাওয়া যায়নি। এসি সার্ভিসিং, ফ্যান মেরামত বা প্লাম্বিং লিখে চেষ্টা করুন।",
  },
  searchBrowseAll: {
    en: "Browse all services",
    bn: "সকল সেবা দেখুন",
  },
  searchHintPrefix: {
    en: "Try:",
    bn: "লিখে দেখুন:",
  },

  // Categories Section
  categoriesEyebrow: {
    en: "Service Categories",
    bn: "সেবার বিভাগসমূহ",
  },
  categoriesTitle: {
    en: "Explore Our Services",
    bn: "আমাদের সেবাসমূহ",
  },
  categoriesSubtitle: {
    en: "Find the right professional for every corner of your home.",
    bn: "আপনার ঘরের প্রতিটি কাজের জন্য উপযুক্ত সেবা খুঁজে নিন।",
  },
  categoriesViewAll: {
    en: "View All Services",
    bn: "সকল সেবা দেখুন",
  },
  categoriesServicesCount: {
    en: "{count} services",
    bn: "{count}টি সেবা",
  },

  // Featured Services Section
  featuredEyebrow: {
    en: "Clear Scope & Starter Estimates",
    bn: "স্পষ্ট কাজের পরিধি ও প্রাথমিক মূল্য",
  },
  featuredTitle: {
    en: "Featured Services",
    bn: "নির্বাচিত সেবাসমূহ",
  },
  featuredSubtitle: {
    en: "Compare included tasks, estimated visit time, and transparent starter BDT demonstration pricing before booking.",
    bn: "বুকিং করার আগে প্রতিটি সেবার কাজের পরিধি, আনুমানিক সময় ও প্রাথমিক নমুনা মূল্য (৳) দেখে নিন।",
  },
  featuredViewDetails: {
    en: "View Details",
    bn: "বিস্তারিত দেখুন",
  },
  featuredBookNow: {
    en: "Book Service",
    bn: "বুক করুন",
  },
  featuredEstimateNote: {
    en: "Starter demonstration estimates in BDT (৳). Replacement parts and materials are separate unless noted.",
    bn: "টাকায় (৳) প্রাথমিক নমুনা মূল্য। উল্লেখ না থাকলে যন্ত্রাংশ ও উপকরণ আলাদা।",
  },

  // Services By Room Section
  roomsEyebrow: {
    en: "Room-by-Room Discovery",
    bn: "ঘর অনুযায়ী সেবা খুঁজুন",
  },
  roomsTitle: {
    en: "Every Room, Every Solution",
    bn: "ঘরের প্রতিটি অংশের জন্য সমাধান",
  },
  roomsSubtitle: {
    en: "Select a room in your home to view matching maintenance, repair, and cleaning services from our catalog.",
    bn: "আপনার বাসার যেকোনো অংশ নির্বাচন করে প্রাসঙ্গিক মেরামত, রক্ষণাবেক্ষণ ও পরিষ্কারের সেবা দেখুন।",
  },
  roomKitchen: {
    en: "Kitchen",
    bn: "রান্নাঘর",
  },
  roomBathroom: {
    en: "Bathroom",
    bn: "বাথরুম",
  },
  roomBedroom: {
    en: "Bedroom",
    bn: "শোবার ঘর",
  },
  roomLiving: {
    en: "Living Room",
    bn: "বসার ঘর",
  },
  roomBalcony: {
    en: "Balcony & Outdoor",
    bn: "বারান্দা ও বাইরের অংশ",
  },
  roomEntireHome: {
    en: "Entire Home",
    bn: "সম্পূর্ণ বাসা",
  },
  roomSelectedServicesTitle: {
    en: "Available services for this space",
    bn: "এই অংশের জন্য উপলব্ধ সেবাসমূহ",
  },
  roomExploreCategory: {
    en: "Explore room services",
    bn: "এই অংশের সেবা দেখুন",
  },

  // How It Works Section
  howEyebrow: {
    en: "Simple 4-Step Flow",
    bn: "সহজ ৪টি ধাপ",
  },
  howTitle: {
    en: "How NearFix Works",
    bn: "নিয়ারফিক্স যেভাবে কাজ করে",
  },
  howSubtitle: {
    en: "A calm, clear booking workflow designed so you know what to expect before requesting a visit.",
    bn: "স্পষ্ট ও সহজ বুকিং প্রক্রিয়া—যাতে সেবা বুক করার আগেই প্রতিটি ধাপ বুঝতে পারেন।",
  },
  howStep1Title: {
    en: "Find Your Service",
    bn: "আপনার সেবা খুঁজুন",
  },
  howStep1Desc: {
    en: "Browse categories or search in English, Bengali, or Banglish to inspect service scopes and starter BDT estimates.",
    bn: "ইংরেজি, বাংলা বা বাংলিশে সার্চ করে কাজের বিবরণ ও প্রাথমিক নমুনা খরচ দেখে আপনার সেবা বেছে নিন।",
  },
  howStep2Title: {
    en: "Choose Your Location & Time",
    bn: "এলাকা ও সময় নির্বাচন করুন",
  },
  howStep2Desc: {
    en: "Select your Sylhet neighborhood, describe the household issue, and pick a convenient visit date and time slot.",
    bn: "সিলেটের এলাকা নির্বাচন করুন, সমস্যার বিবরণ দিন এবং আপনার সুবিধামতো তারিখ ও সময় বেছে নিন।",
  },
  howStep3Title: {
    en: "Confirm Your Booking",
    bn: "বুকিং নিশ্চিত করুন",
  },
  howStep3Desc: {
    en: "Review the estimated breakdown and confirm your request with an instant reference number inside your portal.",
    bn: "আনুমানিক খরচের বিবরণ দেখে বুকিং নিশ্চিত করুন এবং তাৎক্ষণিক রেফারেন্স নম্বর পান।",
  },
  howStep4Title: {
    en: "Get Your Service",
    bn: "সেবা গ্রহণ করুন",
  },
  howStep4Desc: {
    en: "Track booking status updates and coordinate directly through NearFix until the household task is completed.",
    bn: "বুকিংয়ের প্রতিটি ধাপ অনুসরণ করুন এবং কাজ সম্পন্ন হওয়া পর্যন্ত নিয়ারফিক্সের সাথে সমন্বয় রাখুন।",
  },

  // Why Choose NearFix Section
  whyEyebrow: {
    en: "Built for Everyday Homes",
    bn: "প্রতিদিনের ঘরের জন্য নির্মিত",
  },
  whyTitle: {
    en: "Why Choose NearFix?",
    bn: "কেন নিয়ারফিক্স বেছে নেবেন?",
  },
  whySubtitle: {
    en: "Practical tools built specifically for Sylhet households—clear scopes, bilingual navigation, and straightforward booking.",
    bn: "সিলেটের বাসাবাড়ির প্রয়োজন মাথায় রেখে তৈরি—স্পষ্ট তথ্য, দ্বিভাষিক সুবিধা ও সহজ বুকিং।",
  },
  whyFeature1Title: {
    en: "Easy Service Discovery",
    bn: "সহজে সেবা খোঁজা",
  },
  whyFeature1Desc: {
    en: "Search by room, category, or everyday symptoms like cooling issues, fan faults, or leaking taps.",
    bn: "ক্যাটাগরি, ঘরের অংশ বা দৈনন্দিন সমস্যা লিখেই দ্রুত সঠিক সেবা খুঁজে নিন।",
  },
  whyFeature2Title: {
    en: "Bengali & English Support",
    bn: "বাংলা ও ইংরেজি সুবিধা",
  },
  whyFeature2Desc: {
    en: "Switch seamlessly between English, Bengali, or both languages together without losing your progress.",
    bn: "কাজ থামানো ছাড়াই ইংরেজি, বাংলা অথবা দুই ভাষা একসাথে ব্যবহার করুন।",
  },
  whyFeature3Title: {
    en: "Local Service Discovery",
    bn: "স্থানীয় সেবা খোঁজার সুবিধা",
  },
  whyFeature3Desc: {
    en: "Focused on Sylhet City neighborhoods with local BDT (৳) starter estimates and Bangladesh phone formatting.",
    bn: "সিলেট শহরের এলাকা, টাকায় (৳) প্রাথমিক মূল্য ও বাংলাদেশের ফোন ফরম্যাটসহ সাজানো।",
  },
  whyFeature4Title: {
    en: "Convenient Booking",
    bn: "সহজ বুকিং ব্যবস্থা",
  },
  whyFeature4Desc: {
    en: "Explore services freely without forced sign-in, then request a visit in clear guided steps.",
    bn: "লগইন ছাড়াই সকল সেবা দেখুন এবং সহজ ধাপে বুকিং অনুরোধ করুন।",
  },
  whyFeature5Title: {
    en: "Clear Service Information",
    bn: "সেবার বিস্তারিত তথ্য",
  },
  whyFeature5Desc: {
    en: "Every service listing separates included work, excluded materials, and inspection fee rules upfront.",
    bn: "প্রতিটি সেবায় কী অন্তর্ভুক্ত, কী নয় এবং পরিদর্শন ফির নিয়ম পরিষ্কারভাবে উল্লেখ থাকে।",
  },
  whyFeature6Title: {
    en: "Booking Management",
    bn: "বুকিং ব্যবস্থাপনা",
  },
  whyFeature6Desc: {
    en: "Keep addresses, active requests, and past household service records organized in one dashboard.",
    bn: "একই ড্যাশবোর্ডে ঠিকানা, চলমান বুকিং ও পূর্ববর্তী সেবার তথ্য সাজিয়ে রাখুন।",
  },

  // Real Service Gallery Section (Step 12 honest replacement for unmatched Before/After)
  galleryEyebrow: {
    en: "Real Household Work",
    bn: "বাস্তব গৃহস্থালি সেবার ঝলক",
  },
  galleryTitle: {
    en: "Everyday Home Care in Focus",
    bn: "প্রতিদিনের ঘরের যত্ন এক নজরে",
  },
  gallerySubtitle: {
    en: "Explore real residential maintenance tasks across electrical, AC, plumbing, cleaning, painting, and carpentry trades.",
    bn: "এসি, বৈদ্যুতিক, প্লাম্বিং, পরিষ্কার-পরিচ্ছন্নতা, রং ও কাঠের কাজের বাস্তব চিত্র দেখুন।",
  },
  galleryFilterAll: {
    en: "All Trades",
    bn: "সকল কাজ",
  },
  galleryAcTitle: {
    en: "AC Line & Cooling Check",
    bn: "এসি লাইন ও কুলিং পরীক্ষা",
  },
  galleryAcCaption: {
    en: "Pressure check, coil inspection, and seasonal AC tune-up",
    bn: "প্রেশার চেক, কয়েল পরিদর্শন ও মৌসুমি এসি সার্ভিসিং",
  },
  galleryElectricalTitle: {
    en: "Switch & Outlet Repair",
    bn: "সুইচ ও সকেট মেরামত",
  },
  galleryElectricalCaption: {
    en: "Insulated repair of loose wall sockets, switches, and fittings",
    bn: "ঢিলা সকেট, সুইচ ও বৈদ্যুতিক ফিটিংসের নিরাপদ মেরামত",
  },
  galleryPlumbingTitle: {
    en: "Kitchen & Tap Fitting",
    bn: "রান্নাঘরের ট্যাপ ও ফিটিংস",
  },
  galleryPlumbingCaption: {
    en: "Faucet replacement, sink drainage, and minor leak fixes",
    bn: "কল পরিবর্তন, সিঙ্ক ড্রেনেজ ও পাইপ লিক মেরামত",
  },
  galleryCleaningTitle: {
    en: "Bathroom Deep Sanitizing",
    bn: "বাথরুম ডিপ ক্লিনিং",
  },
  galleryCleaningCaption: {
    en: "Tile descaling, basin polishing, and fixture scrubbing",
    bn: "টাইলস, বেসিন ও বাথরুম ফিটিংসের গভীর পরিষ্কার",
  },
  galleryPaintingTitle: {
    en: "Interior Wall Touch-Up",
    bn: "ভেতরের দেয়াল রং টাচ-আপ",
  },
  galleryPaintingCaption: {
    en: "Neat roller finishes for damp patches and scuffed walls",
    bn: "স্যাঁতসেঁতে ও দাগ পড়া দেয়ালে পরিপাটি রোলার ফিনিশ",
  },
  galleryCarpentryTitle: {
    en: "Wood & Furniture Repair",
    bn: "কাঠ ও আসবাবপত্র মেরামত",
  },
  galleryCarpentryCaption: {
    en: "Door hinges, cabinet alignment, and timber restoration",
    bn: "দরজার কব্জা, কেবিনেট ও কাঠের আসবাবের যত্ন",
  },

  // Sylhet City Coverage Section
  sylhetEyebrow: {
    en: "Sylhet-First Platform",
    bn: "সিলেট-কেন্দ্রিক প্ল্যাটফর্ম",
  },
  sylhetTitle: {
    en: "Find Services in Sylhet",
    bn: "সিলেটে সেবা খুঁজুন",
  },
  sylhetSubtitle: {
    en: "Choose a Sylhet City neighborhood to tailor your service discovery. Full neighborhood coverage mapping expands in upcoming phases.",
    bn: "আপনার সেবা খোঁজা সহজ করতে সিলেটের এলাকা নির্বাচন করুন। পূর্ণাঙ্গ এলাকা কভারেজ পরবর্তী ধাপে আরও বিস্তৃত হবে।",
  },
  sylhetSearchPlaceholder: {
    en: "Filter Sylhet neighborhoods...",
    bn: "সিলেটের এলাকা খুঁজুন...",
  },
  sylhetSampleNotice: {
    en: "Sample Sylhet City neighborhoods for discovery; selecting an area does not confirm live provider dispatch yet.",
    bn: "এগুলো সেবা খোঁজার জন্য সিলেটের নমুনা এলাকা; এলাকা নির্বাচন তাৎক্ষণিক টেকনিশিয়ান উপস্থিতি নিশ্চিত করে না।",
  },
  sylhetSelectedBadge: {
    en: "Active area",
    bn: "নির্বাচিত এলাকা",
  },
  sylhetExploreInArea: {
    en: "Browse services for selected area",
    bn: "নির্বাচিত এলাকার সেবা দেখুন",
  },

  // Home Care Preparation Guide (Step 14 honest replacement while no genuine reviews exist yet)
  guideEyebrow: {
    en: "Before You Book",
    bn: "বুকিং করার আগে",
  },
  guideTitle: {
    en: "Quick Home Service Checklist",
    bn: "সেবা বুক করার সহজ নির্দেশিকা",
  },
  guideSubtitle: {
    en: "Helpful steps to make your household repair or cleaning visit smooth, transparent, and well-prepared.",
    bn: "আপনার বাসার মেরামত বা পরিষ্কারের কাজ ঝামেলামুক্ত করতে কিছু প্রয়োজনীয় পরামর্শ।",
  },
  guideCard1Title: {
    en: "Check Scope & Exclusions",
    bn: "কাজের পরিধি ও বাদ পড়া অংশ দেখুন",
  },
  guideCard1Desc: {
    en: "Review each service page to see what is covered in the starter BDT estimate and which spare parts require approval.",
    bn: "প্রতিটি সার্ভিস পেজে প্রাথমিক খরচে কী অন্তর্ভুক্ত এবং কোন যন্ত্রাংশে আলাদা সম্মতি লাগবে তা দেখে নিন।",
  },
  guideCard2Title: {
    en: "Note Specific Symptoms",
    bn: "সমস্যার স্পষ্ট বিবরণ দিন",
  },
  guideCard2Desc: {
    en: "Sharing brief details—such as AC model, breaker tripping, or leak location—helps prepare the right tools.",
    bn: "এসির ধরন, সুইচবোর্ডের সমস্যা বা লিকের স্থান জানালে প্রয়োজনীয় যন্ত্রপাতি নিয়ে আসা সহজ হয়।",
  },
  guideCard3Title: {
    en: "Clear the Work Space",
    bn: "কাজের জায়গাটি ফাঁকা রাখুন",
  },
  guideCard3Desc: {
    en: "Move fragile items away from AC indoor units, sinks, or switchboards before the scheduled visit window.",
    bn: "নির্ধারিত সময়ের আগে এসি, সিঙ্ক বা সুইচবোর্ডের কাছ থেকে ভঙ্গুর জিনিসপত্র সরিয়ে রাখুন।",
  },

  // Join NearFix Account Section
  joinEyebrow: {
    en: "Choose Your Portal",
    bn: "আপনার পোর্টাল বেছে নিন",
  },
  joinTitle: {
    en: "Get Started with NearFix",
    bn: "নিয়ারফিক্সের সাথে শুরু করুন",
  },
  joinSubtitle: {
    en: "Explore services freely as a guest, or sign in to manage household bookings and provider schedules.",
    bn: "অতিথি হিসেবে যেকোনো সময় সেবা দেখুন, অথবা বুকিং ও কাজের সময়সূচি পরিচালনার জন্য লগইন করুন।",
  },
  joinCustomerBadge: {
    en: "For Households",
    bn: "গ্রাহকদের জন্য",
  },
  joinCustomerTitle: {
    en: "I Need a Service",
    bn: "আমার সেবা প্রয়োজন",
  },
  joinCustomerDesc: {
    en: "Discover household services and manage your bookings in one place.",
    bn: "প্রয়োজনীয় সেবা খুঁজুন এবং আপনার বুকিং সহজেই পরিচালনা করুন।",
  },
  joinCustomerLogin: {
    en: "Login",
    bn: "লগইন",
  },
  joinCustomerRegister: {
    en: "Create Account",
    bn: "অ্যাকাউন্ট খুলুন",
  },
  joinProviderBadge: {
    en: "For Skilled Technicians",
    bn: "দক্ষ টেকনিশিয়ানদের জন্য",
  },
  joinProviderTitle: {
    en: "I Provide Services",
    bn: "আমি সেবা প্রদান করি",
  },
  joinProviderDesc: {
    en: "Showcase your professional skills and connect with customers in Sylhet.",
    bn: "আপনার দক্ষতা তুলে ধরুন এবং সিলেটের গ্রাহকদের সাথে যুক্ত হোন।",
  },
  joinProviderLogin: {
    en: "Provider Login",
    bn: "সেবাদাতা লগইন",
  },
  joinProviderApply: {
    en: "Become a Provider",
    bn: "সেবাদাতা হোন",
  },
  joinAdminPrompt: {
    en: "NearFix operations team?",
    bn: "নিয়ারফিক্স অপারেশন টিমের সদস্য?",
  },
  joinAdminLink: {
    en: "Admin Login",
    bn: "অ্যাডমিন লগইন",
  },

  // FAQ Section (8 real questions)
  faqEyebrow: {
    en: "Helpful Answers",
    bn: "প্রয়োজনীয় উত্তর",
  },
  faqTitle: {
    en: "Frequently Asked Questions",
    bn: "সচরাচর জিজ্ঞাসা",
  },
  faqSubtitle: {
    en: "Straightforward answers about how NearFix works today in Sylhet.",
    bn: "সিলেটে নিয়ারফিক্স ব্যবহার সম্পর্কে সাধারণ প্রশ্নের স্পষ্ট উত্তর।",
  },
  faq1Q: {
    en: "What is NearFix?",
    bn: "নিয়ারফিক্স কী?",
  },
  faq1A: {
    en: "NearFix is a Sylhet-focused home service marketplace designed to help households discover electrical, plumbing, AC servicing, cleaning, appliance, painting, carpentry, and pest control services with clear scopes.",
    bn: "নিয়ারফিক্স হলো সিলেট-কেন্দ্রিক হোম সার্ভিস মার্কেটপ্লেস, যেখানে বাসাবাড়ির বৈদ্যুতিক, প্লাম্বিং, এসি সার্ভিসিং, পরিষ্কার, অ্যাপ্লায়েন্স, রং, কাঠমিস্ত্রি ও পোকামাকড় দমন সেবা সহজে খুঁজে পাওয়া যায়।",
  },
  faq2Q: {
    en: "How do I find a service?",
    bn: "কীভাবে সেবা খুঁজব?",
  },
  faq2A: {
    en: "Use the search bar on the homepage or Services page in English, Bengali, or Banglish—for example 'ac thanda hoy na', 'ফ্যান ঘুরে না', or 'kitchen cleaning'—or browse by category and room.",
    bn: "হোমপেজ বা সার্ভিস পেজের সার্চ বারে ইংরেজি, বাংলা বা বাংলিশে (যেমন 'ac thanda hoy na', 'ফ্যান ঘুরে না' বা 'রান্নাঘর পরিষ্কার') লিখে অথবা ক্যাটাগরি ও ঘরের অংশ দেখে সেবা খুঁজুন।",
  },
  faq3Q: {
    en: "How can I create an account?",
    bn: "কীভাবে অ্যাকাউন্ট খুলব?",
  },
  faq3A: {
    en: "Click Create Account in the header or the Get Started section to open the customer registration flow. You can also explore all public services without creating an account first.",
    bn: "উপরের মেনু অথবা 'নিয়ারফিক্সের সাথে শুরু করুন' অংশের 'অ্যাকাউন্ট খুলুন' বাটনে ক্লিক করুন। অ্যাকাউন্ট ছাড়াই আপনি সব পাবলিক সেবা দেখতে পারবেন।",
  },
  faq4Q: {
    en: "How can I book a service?",
    bn: "কীভাবে সেবা বুক করব?",
  },
  faq4A: {
    en: "Open any service to review its included work and starter BDT estimate, click Book Service, enter your Sylhet address and preferred time slot, and confirm your booking request.",
    bn: "যেকোনো সেবার বিস্তারিত ও প্রাথমিক মূল্য দেখে 'বুক করুন' বাটনে ক্লিক করুন, সিলেটের ঠিকানা ও সুবিধামতো সময় দিন এবং বুকিং নিশ্চিত করুন।",
  },
  faq5Q: {
    en: "Can I use NearFix in Bengali?",
    bn: "আমি কি বাংলায় নিয়ারফিক্স ব্যবহার করতে পারি?",
  },
  faq5A: {
    en: "Yes. Use the language selector in the navigation bar to switch between English, Bengali (বাংলা), or Both languages displayed together—your choice stays saved across pages and refreshes.",
    bn: "হ্যাঁ। উপরের নেভিগেশন বারের ভাষা সিলেক্টর থেকে আপনি ইংরেজি, সম্পূর্ণ বাংলা অথবা উভয় ভাষা একসাথে বেছে নিতে পারবেন এবং আপনার পছন্দ সংরক্ষিত থাকবে।",
  },
  faq6Q: {
    en: "How do I become a service provider?",
    bn: "আমি কীভাবে সেবাদাতা হতে পারি?",
  },
  faq6A: {
    en: "Select Become a Provider in the navigation menu or Account section to submit your trade specialty, experience, and Sylhet service areas through the provider onboarding form.",
    bn: "নেভিগেশন বার অথবা অ্যাকাউন্ট অংশ থেকে 'সেবাদাতা হোন' নির্বাচন করে আপনার কাজের দক্ষতা, অভিজ্ঞতা ও সিলেটের এলাকা উল্লেখ করে আবেদন করতে পারবেন।",
  },
  faq7Q: {
    en: "How do I check service prices?",
    bn: "আমি কীভাবে সেবার মূল্য দেখব?",
  },
  faq7A: {
    en: "Every service card and detail page shows clearly labeled starter demonstration estimates in BDT (৳), whether an inspection fee applies, and whether replacement parts are billed separately upon approval.",
    bn: "প্রতিটি সার্ভিস কার্ড ও বিস্তারিত পেজে টাকায় (৳) প্রাথমিক নমুনা মূল্য, পরিদর্শন ফির তথ্য এবং আলাদা যন্ত্রাংশের নিয়ম স্পষ্টভাবে দেওয়া আছে।",
  },
  faq8Q: {
    en: "Which areas are currently supported?",
    bn: "বর্তমানে কোন এলাকায় সেবা পাওয়া যায়?",
  },
  faq8A: {
    en: "NearFix is built Sylhet-first with sample neighborhoods including Zindabazar, Ambarkhana, Uposhohor, Subidbazar, Mirabazar, Shibganj, Tilagor, Pathantula, and Akhalia. Full coverage mapping is planned in Phase 06.",
    bn: "নিয়ারফিক্স সিলেট-কেন্দ্রিক, যেখানে জিন্দাবাজার, আম্বরখানা, উপশহর, সুবিদবাজার, মিরাবাজার, শিবগঞ্জ, টিলাগড়, পাঠানটুলা ও আখালিয়া নমুনা এলাকা হিসেবে যুক্ত আছে। পূর্ণাঙ্গ এলাকা ব্যবস্থা Phase 06-এ যুক্ত হবে।",
  },

  // Final CTA Section
  finalCtaTitle: {
    en: "Ready to Make Home Maintenance Easier?",
    bn: "ঘরের কাজ আরও সহজ করতে প্রস্তুত?",
  },
  finalCtaSubtitle: {
    en: "Explore electrical, plumbing, AC servicing, cleaning, and home repair services tailored for Sylhet City.",
    bn: "সিলেট শহরের জন্য সাজানো বৈদ্যুতিক, প্লাম্বিং, এসি সার্ভিসিং, পরিষ্কার ও ঘরের মেরামতের সেবা ঘুরে দেখুন।",
  },
  finalCtaPrimary: {
    en: "Explore Services",
    bn: "সেবা খুঁজুন",
  },
  finalCtaSecondary: {
    en: "Create Account",
    bn: "অ্যাকাউন্ট খুলুন",
  },
} as const satisfies Record<string, TranslationPair>;
