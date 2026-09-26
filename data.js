// ShramikSetu - Core Data Module
// Complete Indian Construction Trades, Verified Nakas, Active Sites, Workers, Safety & Helplines

const SHRAMIK_DATA = {
  // Supported Cities with Regional Nakas & Ongoing Sites
  cities: {
    delhi_ncr: {
      id: "delhi_ncr",
      name: "Delhi NCR (दिल्ली एनसीआर)",
      center: [28.6250, 77.2800],
      nakas: [
        {
          id: "naka_1",
          name: "Anand Vihar Labour Chowk (आनंद विहार नाका)",
          landmark: "Opposite Fire Station Gate No. 2, ISBT Flyover Pillar 18",
          landmarkHindi: "फायर स्टेशन गेट नं. 2 के सामने, आईएसबीटी फ्लाईओवर पिलर 18",
          coords: [28.6469, 77.3164],
          activeWorkersCount: 145,
          voiceHindi: "आनंद विहार लेबर चौक। फायर स्टेशन गेट नंबर 2 के सामने। 145 कारीगर मौजूद हैं।"
        },
        {
          id: "naka_2",
          name: "Gurugram IFFCO Chowk Naka (इफ्को चौक)",
          landmark: "Beside Sector 29 Polyclinic & Mother Dairy Booth",
          landmarkHindi: "सेक्टर 29 पॉलीक्लीनिक और मदर डेयरी बूथ के पास",
          coords: [28.4720, 77.0726],
          activeWorkersCount: 210,
          voiceHindi: "इफ्को चौक नाका, गुरुग्राम। पॉलीक्लीनिक के पास। 210 मजदूर उपलब्ध हैं।"
        },
        {
          id: "naka_3",
          name: "Noida Sector 62 Chowk (नोएडा 62 मंडी)",
          landmark: "Under Fortis Hospital Foot-over Bridge, Pillar 74",
          landmarkHindi: "फोर्टिस अस्पताल फुट-ओवर ब्रिज के नीचे, पिलर 74",
          coords: [28.6219, 77.3639],
          activeWorkersCount: 180,
          voiceHindi: "नोएडा सेक्टर 62 लेबर मंडी। फोर्टिस अस्पताल फुट ओवर ब्रिज पिलर 74।"
        },
        {
          id: "naka_4",
          name: "Dwarka Mor Chowk (द्वारका मोड़ चौक)",
          landmark: "Near Govt Primary Health Center (PHC), Pillar 788",
          landmarkHindi: "सरकारी प्राथमिक स्वास्थ्य केंद्र (PHC) के पास, पिलर 788",
          coords: [28.6189, 77.0324],
          activeWorkersCount: 120,
          voiceHindi: "द्वारका मोड़ लेबर चौक। सरकारी प्राथमिक स्वास्थ्य केंद्र के पास।"
        }
      ],
      ongoingSites: [
        {
          id: "site_delhi_1",
          title: "Sharma Niwas 3-Storey House Construction",
          titleHindi: "शर्मा निवास - 3 मंजिला मकान निर्माण कार्य",
          contractorName: "Er. Alok Sharma (आलोक शर्मा)",
          contactPhone: "+91 98110-33412",
          locationName: "Preet Vihar, Block B, East Delhi",
          locationHindi: "प्रीत विहार, ब्लॉक बी, पूर्वी दिल्ली",
          reportingLandmark: "Opposite Mother Dairy Booth, Gate No. 4",
          reportingLandmarkHindi: "मदर डेयरी बूथ के सामने, गेट नं. 4",
          distanceKm: 2.1,
          coords: [28.6410, 77.2950],
          musterTime: "8:00 AM (सुबह 8 बजे)",
          shiftType: "Full Day (8 घंटे) + ₹50 चाय नाश्ता",
          totalPay: 1100,
          needs: [
            { tradeId: "mason", tradeName: "राजमिस्त्री (Mason)", countNeeded: 2, wage: 1050 },
            { tradeId: "beldar", tradeName: "बेलदार (Helper)", countNeeded: 4, wage: 650 }
          ],
          femaleFriendly: true,
          facilities: ["स्वच्छ शौचालय", "पीने का ठंडा पानी", "प्राथमिक चिकित्सा (First Aid)"],
          voiceHindi: "शर्मा निवास प्रीत विहार। 2 राजमिस्त्री और 4 बेलदार चाहिए। राजमिस्त्री को 1050 और बेलदार को 650 रुपये मिलेंगे साथ में 50 रुपये चाय भत्ता। मदर डेयरी के सामने सुबह 8 बजे पहुंचें।"
        },
        {
          id: "site_delhi_2",
          title: "DLF Phase 4 Villa Plaster & Tile Renovation",
          titleHindi: "डीएलएफ फेज 4 - विला प्लास्टर व टाइल कार्य",
          contractorName: "Vikas Thekedar (विकास ठेकेदार)",
          contactPhone: "+91 99991-88220",
          locationName: "DLF Phase 4, Sector 28, Gurugram",
          locationHindi: "डीएलएफ फेज 4, सेक्टर 28, गुरुग्राम",
          reportingLandmark: "Near Galleria Circle, behind Apollo Clinic",
          reportingLandmarkHindi: "गैलेरिया सर्कल के पास, अपोलो क्लीनिक के पीछे",
          distanceKm: 3.8,
          coords: [28.4680, 77.0860],
          musterTime: "8:30 AM (सुबह 8:30 बजे)",
          shiftType: "Day Shift + ₹150/घंटा ओवरटाइम",
          totalPay: 1150,
          needs: [
            { tradeId: "tile_mason", tradeName: "टाइल मिस्त्री", countNeeded: 2, wage: 1100 },
            { tradeId: "painter", tradeName: "पेंटर / पुट्टी", countNeeded: 2, wage: 950 },
            { tradeId: "beldar", tradeName: "हेल्पर (Helper)", countNeeded: 2, wage: 650 }
          ],
          femaleFriendly: true,
          facilities: ["साफ पानी", "छायादार शेड", "समय पर नकद/UPI भुगतान"],
          voiceHindi: "डीएलएफ फेज 4 विला कार्य। 2 टाइल मिस्त्री, 2 पेंटर और 2 हेल्पर चाहिए। अपोलो क्लीनिक के पीछे सुबह साढ़े आठ बजे पहुंचें।"
        },
        {
          id: "site_delhi_3",
          title: "Sector 62 Commercial Tower Brick & Shuttering",
          titleHindi: "सेक्टर 62 - व्यावसायिक भवन चुनाई व शटरिंग",
          contractorName: "Gupta Infra Developers",
          contactPhone: "+91 98711-00293",
          locationName: "Sector 62 Institutional Area, Noida",
          locationHindi: "सेक्टर 62, संस्थागत क्षेत्र, नोएडा",
          reportingLandmark: "Opposite Fortis Hospital Gate 2, near Fire Station",
          reportingLandmarkHindi: "फोर्टिस अस्पताल गेट 2 के सामने, फायर स्टेशन के पास",
          distanceKm: 4.5,
          coords: [28.6240, 77.3680],
          musterTime: "8:00 AM",
          shiftType: "8 Hours + Lunch Provided (दोपहर का भोजन मुफ्त)",
          totalPay: 1100,
          needs: [
            { tradeId: "carpenter", tradeName: "बढ़ई (Shuttering)", countNeeded: 3, wage: 1100 },
            { tradeId: "bar_bender", tradeName: "सरिया मिस्त्री", countNeeded: 2, wage: 1000 },
            { tradeId: "beldar", tradeName: "लोडिंग बेलदार", countNeeded: 6, wage: 650 }
          ],
          femaleFriendly: true,
          facilities: ["दोपहर का भोजन", "सुरक्षा हेलमेट", "बीमा कवर्ड"],
          voiceHindi: "नोएडा सेक्टर 62 कमर्शियल टावर। 3 बढ़ई, 2 सरिया मिस्त्री और 6 बेलदार की आवश्यकता है। दोपहर का भोजन मुफ्त मिलेगा। फोर्टिस अस्पताल के पास।"
        }
      ]
    },

    mumbai: {
      id: "mumbai",
      name: "Mumbai MMR (मुंबई)",
      center: [19.1100, 72.8600],
      nakas: [
        {
          id: "naka_m1",
          name: "Andheri West SV Road Naka (अंधेरी नाका)",
          landmark: "Opposite Andheri Fire Brigade Station & BMC Dispensary",
          landmarkHindi: "अंधेरी फायर स्टेशन और बीएमसी डिस्पेंसरी के सामने",
          coords: [19.1197, 72.8464],
          activeWorkersCount: 190,
          voiceHindi: "अंधेरी पश्चिम लेबर नाका। फायर स्टेशन के सामने।"
        },
        {
          id: "naka_m2",
          name: "Thane Teen Hath Naka (ठाणे तीन हाथ नाका)",
          landmark: "Below Flyover near Jupiter Hospital Road Junction",
          landmarkHindi: "फ्लाईओवर के नीचे, ज्यूपिटर अस्पताल रोड",
          coords: [19.1860, 72.9644],
          activeWorkersCount: 160,
          voiceHindi: "ठाणे तीन हाथ नाका। ज्यूपिटर अस्पताल रोड जंक्शन।"
        }
      ],
      ongoingSites: [
        {
          id: "site_mum_1",
          title: "Bandra West 4BHK Luxury Apartment Interior",
          titleHindi: "बांद्रा पश्चिम - 4BHK फ्लैट पेंटिंग व लकड़ी कार्य",
          contractorName: "Salim Khan Thekedar",
          contactPhone: "+91 98200-11234",
          locationName: "Hill Road, Bandra West, Mumbai",
          locationHindi: "हिल रोड, बांद्रा पश्चिम, मुंबई",
          reportingLandmark: "Near Mehboob Studio Gate 3, opposite Police Post",
          reportingLandmarkHindi: "महबूब स्टूडियो गेट 3 के पास, पुलिस चौकी के सामने",
          distanceKm: 3.2,
          coords: [19.0550, 72.8300],
          musterTime: "9:00 AM (सुबह 9 बजे)",
          shiftType: "8 Hours + ₹60 Local Train Allowance",
          totalPay: 1200,
          needs: [
            { tradeId: "painter", tradeName: "पेंटर (Putty & Polish)", countNeeded: 3, wage: 1050 },
            { tradeId: "carpenter", tradeName: "कारपेंटर (Furniture)", countNeeded: 2, wage: 1200 },
            { tradeId: "beldar", tradeName: "सफाई हेल्पर", countNeeded: 2, wage: 700 }
          ],
          femaleFriendly: true,
          facilities: ["लोकल ट्रेन किराया", "चाय पानी", "साफ टॉयलेट"],
          voiceHindi: "बांद्रा पश्चिम फ्लैट कार्य। 3 पेंटर, 2 कारपेंटर और 2 हेल्पर चाहिए। महबूब स्टूडियो के पास सुबह 9 बजे पहुंचें।"
        }
      ]
    },

    bengaluru: {
      id: "bengaluru",
      name: "Bengaluru (बेंगलुरु)",
      center: [12.9500, 77.6200],
      nakas: [
        {
          id: "naka_b1",
          name: "Silk Board Shramik Point (सिल्क बोर्ड चौक)",
          landmark: "Near Agara Fire Station & BMTC Bus Stand Shed",
          landmarkHindi: "अगरा फायर स्टेशन और बस स्टैंड शेड के पास",
          coords: [12.9176, 77.6238],
          activeWorkersCount: 220,
          voiceHindi: "सिल्क बोर्ड लेबर पॉइंट। अगरा फायर स्टेशन के पास।"
        }
      ],
      ongoingSites: [
        {
          id: "site_blr_1",
          title: "HSR Layout Sector 2 Independent House Masonry",
          titleHindi: "एचएसआर लेआउट - स्वतंत्र मकान ईंट चुनाई",
          contractorName: "Ramesh Reddy Construction",
          contactPhone: "+91 94480-55612",
          locationName: "HSR Layout Sector 2, Bengaluru",
          locationHindi: "एचएसआर लेआउट सेक्टर 2, बेंगलुरु",
          reportingLandmark: "Opposite BDA Complex, near Apollo Pharmacy",
          reportingLandmarkHindi: "बीडीए कॉम्प्लेक्स के सामने, अपोलो फार्मेसी के पास",
          distanceKm: 2.8,
          coords: [12.9120, 77.6400],
          musterTime: "8:30 AM",
          shiftType: "Day Shift + Chai & BMTC Bus Pass Support",
          totalPay: 1150,
          needs: [
            { tradeId: "mason", tradeName: "राजमिस्त्री (Mason)", countNeeded: 2, wage: 1100 },
            { tradeId: "beldar", tradeName: "कंक्रीट बेलदार", countNeeded: 4, wage: 700 }
          ],
          femaleFriendly: true,
          facilities: ["बस पास सहायता", "पीने का पानी", "फर्स्ट एड किट"],
          voiceHindi: "एचएसआर लेआउट मकान निर्माण। 2 राजमिस्त्री और 4 बेलदार चाहिए। बीडीए कॉम्प्लेक्स के सामने।"
        }
      ]
    }
  },

  // Indian Trades & Wages
  trades: [
    {
      id: "mason",
      name: "Master Mason / Rajmistri",
      nameHindi: "राजमिस्त्री (ईंट / प्लास्टर)",
      tier: "Skilled (कुशल)",
      icon: "🧱",
      dailyWageMin: 950,
      dailyWageMax: 1200,
      standardRate: 1050,
      halfDayRate: 600,
      otHourlyRate: 150,
      voiceHindi: "राजमिस्त्री। दैनिक मानक मजदूरी ₹1050, 8 घंटे की शिफ्ट।"
    },
    {
      id: "beldar",
      name: "Helper / Beldar / Mazdoor",
      nameHindi: "बेलदार / हेल्पर / मजदूर",
      tier: "Unskilled (अकुशल)",
      icon: "🪣",
      dailyWageMin: 550,
      dailyWageMax: 700,
      standardRate: 650,
      halfDayRate: 380,
      otHourlyRate: 90,
      voiceHindi: "बेलदार एवं सामान्य मजदूर। दैनिक मानक मजदूरी ₹650।"
    },
    {
      id: "painter",
      name: "Painter / Rangai Mistri",
      nameHindi: "पेंटर / रंगाई मिस्त्री",
      tier: "Skilled (कुशल)",
      icon: "🖌️",
      dailyWageMin: 850,
      dailyWageMax: 1100,
      standardRate: 950,
      halfDayRate: 550,
      otHourlyRate: 140,
      voiceHindi: "पेंटर व रंगाई मिस्त्री। मानक मजदूरी ₹950।"
    },
    {
      id: "carpenter",
      name: "Carpenter / Badhai",
      nameHindi: "बढ़ई / शटरिंग मिस्त्री",
      tier: "Skilled (कुशल)",
      icon: "🪚",
      dailyWageMin: 950,
      dailyWageMax: 1250,
      standardRate: 1100,
      halfDayRate: 650,
      otHourlyRate: 160,
      voiceHindi: "बढ़ई व शटरिंग कारीगर। मानक मजदूरी ₹1100।"
    },
    {
      id: "plumber",
      name: "Plumber / Nalbandi",
      nameHindi: "प्लंबर / नलसाज",
      tier: "Skilled (कुशल)",
      icon: "🔧",
      dailyWageMin: 900,
      dailyWageMax: 1150,
      standardRate: 1000,
      halfDayRate: 600,
      otHourlyRate: 150,
      voiceHindi: "प्लंबर और नलसाज। मानक मजदूरी ₹1000।"
    },
    {
      id: "electrician",
      name: "Electrician / Bijli Mistri",
      nameHindi: "बिजली मिस्त्री / इलेक्ट्रीशियन",
      tier: "Skilled (कुशल)",
      icon: "⚡",
      dailyWageMin: 900,
      dailyWageMax: 1200,
      standardRate: 1050,
      halfDayRate: 600,
      otHourlyRate: 150,
      voiceHindi: "बिजली मिस्त्री। मानक मजदूरी ₹1050।"
    },
    {
      id: "bar_bender",
      name: "Bar Bender / Sariya Mistri",
      nameHindi: "सरिया मिस्त्री (बार बेंडर)",
      tier: "Skilled (कुशल)",
      icon: "🏗️",
      dailyWageMin: 900,
      dailyWageMax: 1150,
      standardRate: 1000,
      halfDayRate: 600,
      otHourlyRate: 140,
      voiceHindi: "सरिया मिस्त्री। मानक मजदूरी ₹1000।"
    },
    {
      id: "tile_mason",
      name: "Tile & Marble Fitter",
      nameHindi: "टाइल व मार्बल मिस्त्री",
      tier: "Skilled (कुशल)",
      icon: "📐",
      dailyWageMin: 950,
      dailyWageMax: 1250,
      standardRate: 1100,
      halfDayRate: 650,
      otHourlyRate: 160,
      voiceHindi: "टाइल व मार्बल मिस्त्री। मानक मजदूरी ₹1100।"
    }
  ],

  // Verified Worker Profiles
  workers: [
    {
      id: "W101",
      name: "Rameshwar Prasad (रामेश्वर प्रसाद)",
      gender: "Male",
      age: 38,
      tradeId: "mason",
      experienceYears: 14,
      rating: 4.9,
      completedJobs: 342,
      phone: "+91 98712-33410",
      aadhaarVerified: true,
      eShramNumber: "UAN 8902-3341-1120",
      reportedNaka: "Anand Vihar Labour Chowk",
      distanceKm: 2.1,
      coords: [28.6475, 77.3150],
      badge: "Master Mistri (गोल्ड कारीगर)",
      isFemale: false,
      voiceHindi: "रामेश्वर प्रसाद, 14 वर्ष का अनुभव, राजमिस्त्री। आनंद विहार नाका।"
    },
    {
      id: "W102",
      name: "Sunita Devi (सुनीता देवी)",
      gender: "Female",
      age: 31,
      tradeId: "beldar",
      experienceYears: 6,
      rating: 4.8,
      completedJobs: 218,
      phone: "+91 98114-55610",
      aadhaarVerified: true,
      eShramNumber: "UAN 9912-4411-8840",
      reportedNaka: "Anand Vihar Labour Chowk",
      distanceKm: 2.3,
      coords: [28.6462, 77.3180],
      badge: "Verified Beldar (सत्यापित बेलदार)",
      isFemale: true,
      femaleSafetyEnrolled: true,
      voiceHindi: "सुनीता देवी, 6 वर्ष का अनुभव, सत्यापित बेलदार व साइट हेल्पर। महिला सुरक्षा नामांकित।"
    },
    {
      id: "W103",
      name: "Mohammad Aslam (मोहम्मद असलम)",
      gender: "Male",
      age: 34,
      tradeId: "bar_bender",
      experienceYears: 10,
      rating: 4.9,
      completedJobs: 275,
      phone: "+91 98109-77210",
      aadhaarVerified: true,
      eShramNumber: "UAN 7731-9982-3411",
      reportedNaka: "Gurugram IFFCO Chowk Naka",
      distanceKm: 3.5,
      coords: [28.4735, 77.0710],
      badge: "Senior Sariya Specialist",
      isFemale: false,
      voiceHindi: "मोहम्मद असलम, 10 वर्ष का अनुभव, सरिया मिस्त्री।"
    },
    {
      id: "W104",
      name: "Kamla Bai (कमला बाई)",
      gender: "Female",
      age: 36,
      tradeId: "beldar",
      experienceYears: 9,
      rating: 4.9,
      completedJobs: 310,
      phone: "+91 97188-44310",
      aadhaarVerified: true,
      eShramNumber: "UAN 4452-9910-6712",
      reportedNaka: "Gurugram IFFCO Chowk Naka",
      distanceKm: 3.8,
      coords: [28.4710, 77.0750],
      badge: "Lead Helper (प्रमुख सहायिका)",
      isFemale: true,
      femaleSafetyEnrolled: true,
      voiceHindi: "कमला बाई, 9 वर्ष का अनुभव, प्रमुख सहायिका।"
    },
    {
      id: "W105",
      name: "Jagdish Badhai (जगदीश बढ़ई)",
      gender: "Male",
      age: 42,
      tradeId: "carpenter",
      experienceYears: 18,
      rating: 5.0,
      completedJobs: 490,
      phone: "+91 99102-11009",
      aadhaarVerified: true,
      eShramNumber: "UAN 3310-8821-9954",
      reportedNaka: "Noida Sector 62 Chowk",
      distanceKm: 4.2,
      coords: [28.6230, 77.3620],
      badge: "Master Shuttering Pro",
      isFemale: false,
      voiceHindi: "जगदीश बढ़ई, 18 साल का अनुभव, मास्टर शटरिंग कारीगर।"
    }
  ],

  // Pre-configured Combos
  combos: [
    {
      id: "combo_masonry_basic",
      title: "Standard Masonry Squad (चुनाई व प्लास्टर दल)",
      icon: "🧱",
      composition: [
        { tradeId: "mason", count: 1, label: "1 Master Mistri" },
        { tradeId: "beldar", count: 2, label: "2 Helpers (Beldars)" }
      ],
      totalWorkers: 3,
      estDailyCost: 2350,
      descriptionHindi: "1 राजमिस्त्री और 2 बेलदार का दल। रोज़ाना चुनाई या प्लास्टर हेतु।"
    },
    {
      id: "combo_painting_speed",
      title: "Speed Painting Squad (रंगाई पुट्टी दल)",
      icon: "🎨",
      composition: [
        { tradeId: "painter", count: 2, label: "2 Main Painters" },
        { tradeId: "beldar", count: 1, label: "1 Helper" }
      ],
      totalWorkers: 3,
      estDailyCost: 2550,
      descriptionHindi: "2 पेंटर और 1 हेल्पर। 2BHK फ्लैट में तेज़ी से काम के लिए।"
    },
    {
      id: "combo_shuttering_rcc",
      title: "RCC Slab & Shuttering Squad (स्लैब ढलाई दल)",
      icon: "🏗️",
      composition: [
        { tradeId: "carpenter", count: 2, label: "2 Shuttering Badhai" },
        { tradeId: "bar_bender", count: 1, label: "1 Sariya Mistri" },
        { tradeId: "beldar", count: 3, label: "3 Helpers" }
      ],
      totalWorkers: 6,
      estDailyCost: 5150,
      descriptionHindi: "बीम शटरिंग, सरिया जाल और छत ढलाई के लिए 6 लोगों का दल।"
    }
  ],

  // Grievance Categories & Helplines
  grievanceCategories: [
    { id: "wage_cut", label: "मजदूरी में अनुचित कटौती (Unfair Wage Cut)" },
    { id: "delayed_payment", label: "शाम को भुगतान में देरी (Delayed Payment)" },
    { id: "unsafe_site", label: "असुरक्षित कार्यस्थल / बिना हेलमेट (Unsafe Site)" },
    { id: "no_water_toilet", label: "पीने का पानी या शौचालय नहीं (No Toilet/Water)" },
    { id: "harassment", label: "दुर्व्यवहार या महिला सुरक्षा मुद्दा (Harassment/Safety)" }
  ],

  emergencyHelplines: [
    { name: "पुलिस / आपातकालीन (Police SOS)", number: "112", icon: "🚨" },
    { name: "महिला सुरक्षा हेल्पलाइन (Women Helpline)", number: "1090", icon: "🛡️" },
    { name: "ई-श्रम व लेबर हेल्पलाइन (e-Shram BOCW)", number: "14434", icon: "👷" },
    { name: "एम्बुलेंस / प्राथमिक उपचार (Ambulance)", number: "108", icon: "🚑" }
  ]
};

if (typeof window !== "undefined") {
  window.SHRAMIK_DATA = SHRAMIK_DATA;
}
