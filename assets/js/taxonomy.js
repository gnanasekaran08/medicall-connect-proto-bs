/** Full product taxonomy (matches React src/data/sampleData.ts). Loaded before data.js is optional; data.js also assigns this. */
(function () {
  window.MEDICALL_TAXONOMY = [
    {
      name: "ICU & Critical Care",
      icon: "🫁",
      subCategories: [
        { name: "Patient monitoring" },
        { name: "Respiratory support" },
        { name: "Drug delivery" },
        { name: "Cardiac & resuscitation" },
        { name: "Renal & point-of-care" },
        { name: "ICU furniture" },
        { name: "ICU consumables" },
        { name: "ICU software" },
      ],
    },
    {
      name: "Operation Theatre",
      icon: "🩺",
      subCategories: [
        { name: "Anaesthesia & monitoring" },
        { name: "Surgical equipment" },
        { name: "OT lighting" },
        { name: "Sterilisation" },
        { name: "OT furniture" },
        { name: "OT consumables" },
      ],
    },
    {
      name: "Emergency & Trauma",
      icon: "🚑",
      subCategories: [
        { name: "Resuscitation" },
        { name: "Airway management" },
        { name: "Point-of-care diagnostics" },
        { name: "Trauma & immobilisation" },
        { name: "Emergency furniture" },
      ],
    },
    {
      name: "Radiology & Imaging",
      icon: "📷",
      subCategories: [
        { name: "X-ray & fluoroscopy" },
        { name: "Advanced imaging" },
        { name: "Ultrasound" },
        { name: "Specialised imaging" },
        { name: "Workstation & accessories" },
      ],
    },
    {
      name: "Diagnostics & Laboratory",
      icon: "🔬",
      subCategories: [
        { name: "Haematology & biochemistry" },
        { name: "Immunoassay & molecular" },
        { name: "Histopathology & support" },
        { name: "Neurology & pulmonology diagnostics" },
        { name: "Point-of-care & rapid testing" },
        { name: "Lab furniture & consumables" },
        { name: "Lab IT" },
      ],
    },
    {
      name: "Maternity & Obstetrics",
      icon: "👶",
      subCategories: [
        { name: "Monitoring & diagnostics" },
        { name: "Delivery suite" },
        { name: "NICU — monitoring & respiratory" },
        { name: "NICU — therapy" },
      ],
    },
    {
      name: "Cardiology",
      icon: "❤️",
      subCategories: [
        { name: "Diagnostics & imaging" },
        { name: "Ambulatory monitoring" },
        { name: "Interventional" },
      ],
    },
    {
      name: "Orthopaedics",
      icon: "🦴",
      subCategories: [
        { name: "Surgical instruments & power tools" },
        { name: "Implants & prosthetics" },
        { name: "Orthotics & braces" },
        { name: "Mobility aids" },
      ],
    },
    {
      name: "Neurology",
      icon: "🧠",
      subCategories: [{ name: "Diagnostics" }, { name: "Neurosurgery support" }],
    },
    {
      name: "Urology & Gynaecology",
      icon: "⚕️",
      subCategories: [
        { name: "Urology equipment" },
        { name: "Urology consumables" },
        { name: "Gynaecology equipment" },
        { name: "Gynaecology consumables" },
      ],
    },
    {
      name: "Gastroenterology & Endoscopy",
      icon: "🩻",
      subCategories: [{ name: "Endoscopes" }, { name: "Support equipment" }, { name: "GI diagnostics" }],
    },
    {
      name: "Ophthalmology, ENT & Dental",
      icon: "👁️",
      subCategories: [
        { name: "Ophthalmology" },
        { name: "ENT diagnostics" },
        { name: "ENT surgery" },
        { name: "Dental treatment" },
        { name: "Dental diagnostics" },
      ],
    },
    {
      name: "Ward & Nursing",
      icon: "🛏️",
      subCategories: [{ name: "Patient furniture" }, { name: "Nursing station" }, { name: "Ward monitoring" }],
    },
    {
      name: "Other Departments",
      icon: "🏥",
      hasNestedChildren: true,
      subCategories: [
        {
          name: "Dermatology",
          children: [{ name: "Diagnostics" }, { name: "Treatment" }, { name: "Furniture" }],
        },
        {
          name: "Physiotherapy & Rehabilitation",
          children: [{ name: "Electrotherapy" }, { name: "Rehabilitation" }],
        },
        {
          name: "Nephrology, Dialysis & Pharmacy",
          children: [{ name: "Dialysis" }, { name: "Pharmacy" }],
        },
        {
          name: "Blood Bank & Pathology",
          children: [{ name: "Storage & processing" }, { name: "Compatibility testing" }],
        },
        {
          name: "CSSD & Infection Control",
          children: [
            { name: "CSSD sterilisation" },
            { name: "Infection control equipment" },
            { name: "PPE & disposables" },
          ],
        },
      ],
    },
    {
      name: "Surgical Instruments",
      icon: "🔪",
      subCategories: [
        { name: "General surgery" },
        { name: "Laparoscopic & minimally invasive" },
        { name: "Sutures & wound closure" },
        { name: "Instrument sets & trays" },
      ],
    },
    {
      name: "Hospital Furniture & Fittings",
      icon: "🪑",
      subCategories: [
        { name: "Patient beds" },
        { name: "Patient seating & chairs" },
        { name: "Examination & procedure tables" },
        { name: "Trolleys & carts" },
        { name: "Transport & mobility" },
        { name: "Ward & nursing station" },
        { name: "Clinical workstations & SS fittings" },
      ],
    },
    {
      name: "Consumables & Disposables",
      icon: "🧴",
      subCategories: [
        { name: "IV & injection" },
        { name: "Respiratory disposables" },
        { name: "Wound care & dressings" },
        { name: "Catheters & drainage" },
        { name: "Surgical consumables" },
        { name: "Lab consumables" },
      ],
    },
    {
      name: "Hospital Infrastructure",
      icon: "🏗️",
      subCategories: [
        { name: "Medical gas" },
        { name: "Power & electrical" },
        { name: "HVAC & safety" },
        { name: "Waste & transport" },
      ],
    },
    {
      name: "Hospital IT & Software",
      icon: "💻",
      subCategories: [{ name: "Clinical systems" }, { name: "Analytics & connectivity" }],
    },
  ];
})();
