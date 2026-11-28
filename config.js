/**
 * ============================================================================
 *  WEDDING INVITATION CONFIGURATION
 *  Edit this single file to update details, swap Ganesha PNG, add photos,
 *  or customize the Groom-side schedule later.
 * ============================================================================
 */

window.WEDDING_CONFIG = {
  // Visual Assets (relative to root folder)
  // Tip: Save the AI-generated royal Ganesha image as 'assets/ganesha.png'
  // and change this value to 'assets/ganesha.png' (white background blends automatically!).
  ganeshaImage: "assets/ganesha.png",
  musicFile: "assets/music.mp3",

  // Shared Wedding Date & Countdown Target (ISO 8601 with IST +05:30)
  weddingDateISO: "2026-12-11T20:00:00+05:30",
  weddingDateDisplay: "Friday, 11 December 2026",
  weddingShortDate: "11 · 12 · 2026",

  // Venue Details
  venue: {
    name: "Vijay Paradise",
    nameHindi: "विजय पैराडाईज़",
    address: "Near SKIT, Jagatpura, Jaipur",
    addressHindi: "SKIT के पास, जगतपुरा, जयपुर",
    mapsUrl: "https://maps.app.goo.gl/EoQRYurAtvivaUSV7",
    city: "Jaipur, Rajasthan"
  },

  // Calendar Event Details (for Android Google Calendar & iOS .ics)
  calendar: {
    startUTC: "20261211T133000Z", // 7:00 PM IST on Dec 11, 2026
    endUTC: "20261211T183000Z",   // 12:00 AM IST
    location: "Vijay Paradise, Near SKIT, Jagatpura, Jaipur"
  },

  // Invocations & Shlokas (Authentic Devanagari)
  invocations: {
    topLeft: "।। श्री गणेशाय नमः ।।",
    topRight: "।। ॐ हनुमते नमः ।।",
    heroShlokaLine1: "विघ्न हरण मंगल करण, गणनायक गणराज।",
    heroShlokaLine2: "प्रथम निमंत्रण आपको, सकल सुधारो काज।।",
    eventsShlokaLine1: "ॐ वक्रतुण्ड महाकाय सूर्य कोटि समप्रभः।",
    eventsShlokaLine2: "निर्विघ्नं कुरूमे देव सर्व कार्येषु सर्वदा।।"
  },

  // Couple & Family Details (Exact from Invitation Card)
  bride: {
    prefix: "Sau. Kan.",
    prefixHindi: "सौ. कां.",
    name: "Ishita",
    nameHindi: "इशिता",
    initial: "I",
    relationToGrandparents: "Granddaughter of",
    grandparents: "",
    relationToParents: "Daughter of",
    parents: "Smt. Renu & Shri Kamlesh Sharma",
    residence: "Indira Gandhi Nagar, Jaipur"
  },

  groom: {
    prefix: " ",
    prefixHindi: " ",
    name: "Shashank",
    nameHindi: "शशांक",
    initial: "S",
    relationToGrandparents: "",
    grandparents: "Smt. Pushpa Devi & Late Shri Kailash Chandra Sharma",
    relationToParents: "Son of",
    parents: "Smt. Babita & Shri Deepak Sharma",
    residence: "Moti Doongri, Jaipur"
  },

  // Small Curated Photo Gallery
  // Replace with your real photos (e.g. "assets/photos/1.jpg") anytime.
  gallery: [
    { src: "assets/photos/1.jpeg", caption: "Ishita- The pretty little troublemaker" },
    { src: "assets/photos/2.jpeg", caption: "Shashank- The calm and composed one" },
    { src: "assets/photos/3.jpeg", caption: "The perfect combination of love and us. " },
    { src: "assets/photos/4.jpeg", caption: "Written in the Stars" }
  ],

  // ==========================================================================
  //  SIDE-SPECIFIC SETTINGS (BRIDE vs GROOM)
  // ==========================================================================
  sides: {
    bride: {
      pageTitle: "Ishita Weds Shashank | Royal Wedding Invitation",
      monogram: ["I", "S"],
      coupleHeadline: "Ishita & Shashank",
      calendarTitle: "Wedding: Ishita Weds Shashank",
      rsvpWhatsApp: "917014313503",
      rsvpDisplayPhone: "+91 70143 13503",
      hostIntro: "With the boundless grace of the Almighty,",
      hostFamilyLead: "Smt. Kaushalya Devi & Late Shri Keshav Dev Sharma",
      hostSubline: "cordially invite you to grace the auspicious wedding ceremony of their beloved granddaughter",
      footerFamily: "The Sharma Family · Indira Gandhi Nagar, Jaipur",
      order: ["bride", "groom"],
      events: [
        {
          date: "Monday, 7 December 2026",
          dateHindi: "सोमवार, 7 दिसम्बर, 2026",
          items: [
            {
              title: "Ganesh Nimantran",
              titleHindi: "गणेश निमंत्रण",
              time: "5:00 AM",
              note: "At Residence (निवास स्थान)",
              icon: "kalash"
            }
          ]
        },
        {
          date: "Wednesday, 9 December 2026",
          dateHindi: "बुधवार, 9 दिसम्बर, 2026",
          items: [
            {
              title: "Sankadi Bindayak",
              titleHindi: "सांकड़ी बिन्दायक",
              time: "11:00 AM",
              note: "",
              icon: "diya"
            },
            {
              title: "Mehendi",
              titleHindi: "मेहन्दी",
              time: "1:00 PM",
              note: "",
              icon: "mehendi"
            }
          ]
        },
        {
          date: "Thursday, 10 December 2026",
          dateHindi: "गुरूवार, 10 दिसम्बर, 2026",
          items: [
            {
              title: "Lagna-Tika",
              titleHindi: "लग्न-टीका",
              time: "4:00 PM",
              note: "",
              icon: "tilak"
            }
          ]
        },
        {
          date: "Friday, 11 December 2026",
          dateHindi: "शुक्रवार, 11 दिसम्बर, 2026",
          highlight: true,
          items: [
            {
              title: "Chak-Bhat",
              titleHindi: "चाक-भात",
              time: "8:00 AM",
              note: "",
              icon: "kalash"
            },
            {
              title: "Pritibhoj",
              titleHindi: "प्रीतिभोज",
              time: "7:00 PM onwards",
              note: "Until your gracious arrival (आपके आगमन तक)",
              icon: "feast"
            },
            {
              title: "Swagat Baraat",
              titleHindi: "स्वागत बारात",
              time: "8:00 PM",
              note: "Vijay Paradise, Jagatpura",
              icon: "baraat"
            },
            {
              title: "Panigrahan Sanskar",
              titleHindi: "पाणिग्रहण संस्कार",
              time: "As per Shubh Lagna",
              note: "शुभलग्नानुसार",
              icon: "pheras"
            }
          ]
        }
      ]
    },

    groom: {
      pageTitle: "Shashank Weds Ishita | Royal Wedding Invitation",
      monogram: ["S", "I"],
      coupleHeadline: "Shashank & Ishita",
      calendarTitle: "Wedding: Shashank Weds Ishita",
      rsvpWhatsApp: "919928151517",
      rsvpDisplayPhone: "+91 99281 51517",
      hostIntro: "With the boundless grace of the Almighty,",
      hostFamilyLead: "Smt. Pushpa Devi & Late Shri Kailash Chandra Sharma",
      hostSubline: "cordially invite you to grace the auspicious wedding ceremony of their beloved grandson",
      footerFamily: "The Sharma Family · Moti Doongri, Jaipur",
      baraatNote: "Baraat departs from residence by bus on 11 Dec 2026 at 5:00 PM, assembles at Hotel Arna Palace, and proceeds to Vijay Paradise, SKIT College Road.",
      pratishthan: "Shri Kailash Mishthan Bhandar, Near Moti Doongri Ganesh Mandir, Jaipur",
      order: ["groom", "bride"],
      events: [
        {
          date: "Thursday, 3 December 2026",
          dateHindi: "गुरूवार, 3 दिसम्बर, 2026",
          items: [
            {
              title: "Ganesh Nimantran",
              titleHindi: "गणेश निमंत्रण",
              time: "Morning",
              note: "प्रातः काल",
              icon: "kalash"
            }
          ]
        },
        {
          date: "Wednesday, 9 December 2026",
          dateHindi: "बुधवार, 9 दिसम्बर, 2026",
          items: [
            {
              title: "Sankadi Vinayak",
              titleHindi: "सांकड़ी विनायक",
              time: "9:00 AM",
              note: "",
              icon: "diya"
            }
          ]
        },
        {
          date: "Thursday, 10 December 2026",
          dateHindi: "गुरूवार, 10 दिसम्बर, 2026",
          items: [
            {
              title: "Haldi",
              titleHindi: "हल्दी",
              time: "8:00 AM",
              note: "",
              icon: "diya"
            },
            {
              title: "Chak-Bhat",
              titleHindi: "चाक-भात",
              time: "12:30 PM",
              note: "",
              icon: "kalash"
            },
            {
              title: "Lagna-Tika",
              titleHindi: "लग्न-टीका",
              time: "4:00 PM",
              note: "",
              icon: "tilak"
            },
            {
              title: "Mahila Sangeet",
              titleHindi: "महिला संगीत",
              time: "6:00 PM",
              note: "",
              icon: "mehendi"
            },
            {
              title: "Pritibhoj",
              titleHindi: "प्रीतिभोज",
              time: "6:30 PM onwards",
              note: "Until your gracious arrival (आपके आगमन तक)",
              icon: "feast"
            }
          ]
        },
        {
          date: "Friday, 11 December 2026",
          dateHindi: "शुक्रवार, 11 दिसम्बर, 2026",
          highlight: true,
          items: [
            {
              title: "Nikasi",
              titleHindi: "निकासी",
              time: "4:30 PM",
              note: "",
              icon: "baraat"
            },
            {
              title: "Panigrahan Sanskar",
              titleHindi: "पाणिग्रहण संस्कार",
              time: "As per Shubh Lagna",
              note: "शुभलग्नानुसार",
              icon: "pheras"
            }
          ]
        }
      ]
    }
  }
};
