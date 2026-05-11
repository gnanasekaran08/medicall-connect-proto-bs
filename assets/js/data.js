/**
 * Medicall static site — sample data (vanilla JS).
 * Edit this file to change catalogue copy. Mirrors src/data/sampleData.ts at a smaller scale.
 */
(function () {
  var taxonomy = typeof window !== "undefined" && window.MEDICALL_TAXONOMY ? window.MEDICALL_TAXONOMY : [];

  const vendors = [
    {
      id: "mindray",
      name: "Mindray",
      type: "International Manufacturer",
      location: "Pan India",
      editions: ["Chennai 2026", "Delhi 2025", "Chennai 2024", "Hyderabad 2024"],
      since: 2017,
      rating: 4.8,
      hall: "Hall 1",
      stall: "A-12",
      briefDescription:
        "Global leader in medical devices specialising in patient monitoring, in-vitro diagnostics and medical imaging.",
    },
    {
      id: "siemens",
      name: "Siemens Healthineers",
      type: "International Manufacturer",
      location: "Pan India",
      editions: ["Chennai 2026", "Delhi 2025", "Chennai 2024"],
      since: 2015,
      rating: 4.9,
      hall: "Hall 1",
      stall: "A-24",
      briefDescription: "Medical imaging, laboratory diagnostics and advanced therapies.",
    },
    {
      id: "philips",
      name: "Philips Healthcare",
      type: "International Manufacturer",
      location: "Pan India",
      editions: ["Chennai 2026", "Delhi 2025", "Chennai 2024", "Delhi 2023"],
      since: 2016,
      rating: 4.7,
      hall: "Hall 2",
      stall: "B-08",
      briefDescription: "Diagnostic imaging, patient monitoring and connected care.",
    },
    {
      id: "bpl",
      name: "BPL Medical",
      type: "Local Manufacturer",
      location: "Bangalore",
      editions: ["Chennai 2026", "Delhi 2025", "Chennai 2024"],
      since: 2018,
      rating: 4.5,
      hall: "Hall 2",
      stall: "B-19",
      briefDescription: "Indian medical electronics — monitoring, ECG, maternal-child health.",
    },
    {
      id: "ge",
      name: "GE Healthcare",
      type: "International Manufacturer",
      location: "Pan India",
      editions: ["Delhi 2025", "Chennai 2024", "Delhi 2023"],
      since: 2015,
      rating: 4.8,
      hall: "Hall 3",
      stall: "C-05",
      briefDescription: "Medical technology, digital solutions and precision health.",
    },
    {
      id: "mednob",
      name: "Mednob",
      type: "Local Manufacturer",
      location: "Chennai",
      editions: ["Chennai 2026", "Chennai 2024", "Hyderabad 2024"],
      since: 2019,
      rating: 4.3,
      hall: "Hall 3",
      stall: "C-22",
      briefDescription: "Cost-effective hospital equipment for smaller facilities across South India.",
    },
    {
      id: "sudar",
      name: "Sudar Medicals",
      type: "Local Manufacturer",
      location: "Chennai",
      editions: ["Chennai 2026", "Chennai 2024"],
      since: 2020,
      rating: 4.2,
      hall: "Hall 4",
      stall: "D-11",
      briefDescription: "Hospital furniture, OT equipment and consumables.",
    },
  ];

  const expoEditions = [
    { name: "Chennai 2026", date: "Mar 13–15, 2026", venue: "Chennai Trade Centre", exhibitors: "800+", upcoming: true },
    { name: "Delhi 2025", date: "Oct 14–16, 2025", venue: "IEML Greater Noida", exhibitors: "400+", upcoming: false },
    { name: "Chennai 2024", date: "Mar 8–10, 2024", venue: "Chennai Trade Centre", exhibitors: "700+", upcoming: false },
    { name: "Hyderabad 2024", date: "Jan 19–21, 2024", venue: "HICC Hyderabad", exhibitors: "350+", upcoming: false },
    { name: "Delhi 2023", date: "Oct 6–8, 2023", venue: "Pragati Maidan Delhi", exhibitors: "400+", upcoming: false },
    { name: "Kolkata 2023", date: "Jul 21–23, 2023", venue: "Milan Mela Kolkata", exhibitors: "300+", upcoming: false },
  ];

  const articles = [
    { id: "1", title: "142 exhibitors confirmed for Medicall Delhi 2025 — here is who is coming", category: "Expo News", excerpt: "From international giants to specialised Indian manufacturers.", author: "Medicall Editorial Team", date: "October 1, 2025" },
    { id: "2", title: "How to evaluate ICU ventilators for a 50-bed hospital", category: "Buyer Guides", excerpt: "A practical framework for hospital administrators.", author: "Dr. Sanjay Mehta", date: "September 20, 2025" },
    { id: "3", title: "How a clinic in Coimbatore upgraded their diagnostics for ₹8 lakhs", category: "Buyer Stories", excerpt: "Discovering the right exhibitor at Medicall Chennai 2024.", author: "Medicall Editorial Team", date: "September 15, 2025" },
    { id: "4", title: "What's new in patient monitoring in 2025", category: "Industry Trends", excerpt: "Wireless vitals and AI-assisted alerts.", author: "Priya Iyer", date: "September 10, 2025" },
    { id: "5", title: "Understanding AMC contracts — what to ask before signing", category: "Buyer Guides", excerpt: "How to negotiate annual maintenance contracts.", author: "Medicall Editorial Team", date: "September 5, 2025" },
    { id: "6", title: "Finding a reliable ECG exhibitor in Andhra Pradesh", category: "Buyer Stories", excerpt: "One hospital owner's story.", author: "Dr. Ravi Kumar", date: "August 28, 2025" },
    { id: "7", title: "Why Indian manufacturers are gaining ground", category: "Industry Trends", excerpt: "PLI schemes and improving quality standards.", author: "Priya Iyer", date: "August 20, 2025" },
  ];

  const categories = taxonomy.length
    ? taxonomy.map(function (c) {
        return c.name;
      })
    : [];

  /** name, category, subCategory, optional subSubCategory (Other Departments only) */
  const SEEDS = [
    ["Multiparameter Patient Monitor", "ICU & Critical Care", "Patient monitoring"],
    ["Infusion Pump", "ICU & Critical Care", "Drug delivery"],
    ["High Flow Nasal Cannula (HFNC)", "ICU & Critical Care", "Respiratory support"],
    ["LED OT Lights", "Operation Theatre", "OT lighting"],
    ["Electrosurgical Unit", "Operation Theatre", "Surgical equipment"],
    ["Anaesthesia Workstation", "Operation Theatre", "Anaesthesia & monitoring"],
    ["AED", "Emergency & Trauma", "Resuscitation"],
    ["Portable Ultrasound (POCUS)", "Emergency & Trauma", "Point-of-care diagnostics"],
    ["Digital X-ray", "Radiology & Imaging", "X-ray & fluoroscopy"],
    ["MRI", "Radiology & Imaging", "Advanced imaging"],
    ["Ultrasound Machine", "Radiology & Imaging", "Ultrasound"],
    ["Haematology Analyser", "Diagnostics & Laboratory", "Haematology & biochemistry"],
    ["PCR / Molecular Diagnostics System", "Diagnostics & Laboratory", "Immunoassay & molecular"],
    ["CTG Machine", "Maternity & Obstetrics", "Monitoring & diagnostics"],
    ["Obstetric Ultrasound", "Maternity & Obstetrics", "Monitoring & diagnostics"],
    ["Foetal Doppler", "Maternity & Obstetrics", "Monitoring & diagnostics"],
    ["Wireless CTG Patch System", "Maternity & Obstetrics", "Monitoring & diagnostics"],
    ["Delivery Table", "Maternity & Obstetrics", "Delivery suite"],
    ["Baby Resuscitaire", "Maternity & Obstetrics", "Delivery suite"],
    ["Birthing Stool", "Maternity & Obstetrics", "Delivery suite"],
    ["Neonatal Multiparameter Monitor", "Maternity & Obstetrics", "NICU — monitoring & respiratory"],
    ["Neonatal Ventilator", "Maternity & Obstetrics", "NICU — monitoring & respiratory"],
    ["HFNC Neonatal Circuit", "Maternity & Obstetrics", "NICU — monitoring & respiratory"],
    ["Infant Incubator", "Maternity & Obstetrics", "NICU — therapy"],
    ["Radiant Warmer", "Maternity & Obstetrics", "NICU — therapy"],
    ["Phototherapy Unit", "Maternity & Obstetrics", "NICU — therapy"],
    ["Bilirubinometer", "Maternity & Obstetrics", "NICU — therapy"],
    ["12-lead ECG", "Cardiology", "Diagnostics & imaging"],
    ["Holter Monitor", "Cardiology", "Ambulatory monitoring"],
    ["Orthopaedic Power Drill", "Orthopaedics", "Surgical instruments & power tools"],
    ["EEG Machine (Neuro)", "Neurology", "Diagnostics"],
    ["Lithotripter (ESWL)", "Urology & Gynaecology", "Urology equipment"],
    ["Video Gastroscope", "Gastroenterology & Endoscopy", "Endoscopes"],
    ["Phaco Machine", "Ophthalmology, ENT & Dental", "Ophthalmology"],
    ["Nurse Call System", "Ward & Nursing", "Ward monitoring"],
    ["Dialysis Machine", "Other Departments", "Nephrology, Dialysis & Pharmacy", "Dialysis"],
    ["Automated Dispensing Cabinet", "Other Departments", "Nephrology, Dialysis & Pharmacy", "Pharmacy"],
    ["Dermatoscope", "Other Departments", "Dermatology", "Diagnostics"],
    ["TENS / IFT Unit", "Other Departments", "Physiotherapy & Rehabilitation", "Electrotherapy"],
    ["Basic Surgery Sets", "Surgical Instruments", "Instrument sets & trays"],
    ["ICU Electric Bed (HF)", "Hospital Furniture & Fittings", "Patient beds"],
    ["IV Cannula (Cons)", "Consumables & Disposables", "IV & injection"],
    ["Medical Gas Pipeline (MGPS)", "Hospital Infrastructure", "Medical gas"],
    ["HIS (Hospital Information System)", "Hospital IT & Software", "Clinical systems"],
  ];

  const VROT = ["mindray", "siemens", "philips", "bpl", "ge", "mednob", "sudar"];
  const EXPOS = ["Chennai 2026", "Delhi 2025", "Chennai 2024", "Hyderabad 2024"];

  const halls = ["Hall 1", "Hall 2", "Hall 3", "Hall 4"];

  const products = SEEDS.map(function (row, i) {
    const vid = VROT[i % VROT.length];
    const v = vendors.find(function (x) {
      return x.id === vid;
    });
    return {
      id: "p-" + String(i + 1).padStart(3, "0"),
      name: row[0],
      category: row[1],
      subCategory: row[2],
      subSubCategory: row[3],
      vendor: v.name,
      vendorId: vid,
      expo: EXPOS[i % EXPOS.length],
      rating: Math.round((4.2 + (i % 8) * 0.08) * 10) / 10,
      reviewCount: ((i * 17) % 14) + 1,
      origin: i % 3 === 0 ? "Indian" : "International",
      priceRange: "Contact exhibitor for quotation",
      hall: v.hall,
      stall: v.stall,
      badge: i % 11 === 0 ? "New" : undefined,
      description:
        row[0] +
        " — hospital-grade equipment suitable for continuous clinical use. Contact the exhibitor for specifications, warranty and installation.",
      features: [
        "Hospital-grade construction",
        "Nationwide service network options",
        "Documentation for tender and compliance",
      ],
      specs: [
        ["Power Supply", "AC 100–240V, 50/60 Hz"],
        ["Display", '10.4" colour TFT'],
        ["Weight", 8 + (i % 6) + " kg"],
        ["Origin", i % 3 === 0 ? "Made in India" : "Imported"],
      ],
      certifications: ["CE", "ISO 13485"],
    };
  });

  window.MEDICALL_DATA = {
    taxonomy: taxonomy,
    halls: halls,
    vendors: vendors,
    articles: articles,
    expoEditions: expoEditions,
    categories: categories,
    products: products,
    getCategoryNode: function (name) {
      return taxonomy.find(function (c) {
        return c.name === name;
      });
    },
    getVendor: function (id) {
      return vendors.find(function (v) {
        return v.id === id;
      });
    },
    getProduct: function (id) {
      return products.find(function (p) {
        return p.id === id;
      });
    },
    getArticle: function (id) {
      return articles.find(function (a) {
        return a.id === id;
      });
    },
    productsByVendor: function (vendorId) {
      return products.filter(function (p) {
        return p.vendorId === vendorId;
      });
    },
    similarProducts: function (productId, category, limit) {
      limit = limit || 4;
      return products
        .filter(function (p) {
          return p.id !== productId && p.category === category;
        })
        .slice(0, limit);
    },
  };
})();
