export interface Executive {
  id: string;
  name: string;
  title: string;
  role: string;
  image: string;
  phone?: string;
  email?: string;
  location?: string;
  setOrClass?: string;
  education?: string;
  tagline: string;
  shortBio: string;
  fullBio: string[];
  keyAttributes?: string[];
  experiences?: string[];
  qualifications?: { period: string; qualification: string; institution: string }[];
  referees?: { name: string; title: string; phone: string }[];
  achievements?: string[];
}

export const EXECUTIVES: Executive[] = [
  {
    id: "president",
    name: "Tersoo Aga, PhD",
    title: "Associate Professor & Lead Consultant",
    role: "National President",
    image: "/president.jpg",
    location: "Jos, Plateau State & Makurdi, Benue State",
    tagline: "Associate Professor of Economic Geology & Lead Partner at Aga Geoscience Consulting",
    shortBio:
      "Tersoo Aga, PhD is the Lead Partner at Aga Geoscience Consulting, where he provides expert geological services to a broad spectrum of mining enterprises. He is Associate Professor of Economic Geology and Mineral Exploration at the University of Jos and pioneer Dean of Students Affairs at UAST.",
    fullBio: [
      "Tersoo Aga, PhD is the Lead Partner at Aga Geoscience Consulting, where he provides expert geological services to a broad spectrum of mining enterprises.",
      "He is Associate Professor of Economic Geology and Mineral Exploration at the University of Jos in Plateau State and the pioneer Dean of Students Affairs and Head, Department of Geology and Mining at the University of Agriculture, Science and Technology (UAST), Ihugh in Benue State of Nigeria.",
      "Tersoo is also the Chairperson Makurdi Chapter of the Nigerian Mining and Geoscience Society (NMGS). He is a proud member of Nigerian Society of Economic Geologists (NSEG), Council of Mining Engineers and Geoscientists (COMEG) and the Geological Society of Africa (GSAf).",
      "He serves on the Committee for the Comprehensive Gemological and Jewelry Curriculum for Africa at the African Minerals Development Centre (AMDC) of the African Union (AU) in Ethiopia. He is Chair of the Master Classes at the annual Nigerian Gold and Gemstones Conferences in Lagos and Technical Advisor to the Benue Geo-Mining Company.",
      "Aga has over fifty (50) publications in books, technical reports, and peer-reviewed scientific articles. He has delivered Lead Papers and Keynote Addresses at several conferences across Nigeria and Africa. Passionate about mentorship and leadership development, Aga is dedicated to guiding the next generation of professionals in his field and steering POBA to greater heights."
    ],
    keyAttributes: [
      "Pioneer Academic & Administrative Leadership",
      "Over 50 Scientific Publications & Peer-Reviewed Books",
      "African Union (AU) AMDC Curriculum Committee Member",
      "Chairperson NMGS Makurdi Chapter & Technical Advisor"
    ],
    experiences: [
      "Lead Partner, Aga Geoscience Consulting",
      "Associate Professor of Economic Geology & Mineral Exploration, University of Jos",
      "Pioneer Dean of Students Affairs & HoD Geology and Mining, UAST Ihugh",
      "Technical Advisor, Benue Geo-Mining Company",
      "Chair, Master Classes at Nigerian Gold & Gemstones Conferences, Lagos"
    ],
    achievements: [
      "Chairperson, Nigerian Mining and Geoscience Society (NMGS) Makurdi Chapter",
      "Member, COMEG, NSEG & Geological Society of Africa (GSAf)",
      "Committee Member, Gemological & Jewelry Curriculum for Africa, AMDC (African Union, Ethiopia)",
      "Over 50 publications in books, technical reports & peer-reviewed articles"
    ]
  },
  {
    id: "vp1",
    name: "Umar Faruk Usman",
    title: "Registered Town Planner | Urban Development Specialist",
    role: "1st National Vice President (VP1)",
    image: "/vp1.jpeg",
    email: "farukallahkyauta@gmail.com",
    location: "Nasarawa LGA, Nasarawa State & Abuja (FCDA)",
    tagline: "1st National Vice President (VP1) | Registered Town Planner at FCDA (Development Control)",
    shortBio:
      "Umar Faruk Usman serves as the 1st National Vice President (VP1) of POBA. Hailing from Nasarawa Local Government Area of Nasarawa State, he is a Registered Town Planner working with the Federal Capital Development Authority (FCDA) Development Control.",
    fullBio: [
      "Umar Faruk Usman serves as the 1st National Vice President (VP1) of the Pankshin Old Boys Association (POBA), bringing strong administrative leadership and professional excellence to the National Executive Council.",
      "He hails from Nasarawa Local Government Area in Nasarawa State, Nigeria, and is a Registered Town Planner with extensive professional practice in urban planning and regulatory development.",
      "He currently works with the Federal Capital Development Authority (FCDA) in the Department of Development Control, contributing to orderly urban growth, planning compliance, and sustainable city administration.",
      "Umar Faruk Usman is a Member of the National Institute of Town Planners and a Member of the Teachers Registration Council of Nigeria (TRCN), reflecting his dual commitment to professional urban planning standards and educational excellence."
    ],
    keyAttributes: [
      "1st National Vice President (VP1), POBA",
      "Registered Town Planner",
      "Member, National Institute of Town Planners",
      "Member, Teachers Registration Council of Nigeria"
    ],
    qualifications: [
      {
        period: "Professional Registration",
        qualification: "Registered Town Planner",
        institution: "Town Planners Registration & Practice"
      },
      {
        period: "Professional Body",
        qualification: "Member, National Institute of Town Planners",
        institution: "National Institute of Town Planners"
      },
      {
        period: "Education Council",
        qualification: "Member, Teachers Registration Council of Nigeria",
        institution: "Teachers Registration Council of Nigeria"
      }
    ],
    experiences: [
      "1st National Vice President (VP1), Pankshin Old Boys Association (POBA)",
      "Development Control Officer / Town Planner, Federal Capital Development Authority (FCDA)"
    ],
    achievements: [
      "Registered Town Planner",
      "Member, National Institute of Town Planners",
      "Member, Teachers Registration Council of Nigeria",
      "Serving at FCDA (Development Control)"
    ]
  },
  {
    id: "vp2",
    name: "Rev. Isa Mohammed Tongtep",
    title: "Clergy, Sports Administrator & Servant-Leader",
    role: "2nd National Vice President (VP2)",
    image: "/rev.jpeg",
    location: "Plateau State, Nigeria",
    setOrClass: "Set 91 (Head Boy)",
    education: "B.A. Pastoral Theology | Public Administration | Sports Management (NIS, Lagos)",
    tagline: "Set 91 Head Boy & Secretary General, Plateau Football Association",
    shortBio:
      "Rev. Isa Mohammed Tongtep (Set 91 Head Boy) serves as the 2nd National Vice President of POBA. An ordained minister, sports administrator, and NGO Project Co-ordinator, he is currently the Secretary General of the Plateau Football Association.",
    fullBio: [
      "Rev. Isa Mohammed Tongtep is a proud alumnus of Government College Pankshin from Set 91, where he served with distinction as Head Boy. He currently serves as the 2nd National Vice President (VP2) of the Pankshin Old Boys Association (POBA).",
      "He is a Graduate of Public Administration from Plateau State Polytechnic and studied Sports Management at the National Institute for Sports (NIS), Lagos, where he is also a Member of NIS. He additionally holds a B.A. in Pastoral Theology.",
      "In sports administration, Rev. Isa currently serves as the Secretary General of the Plateau Football Association, the football governing body in Plateau State and an affiliate of the Nigeria Football Federation (NFF), Abuja.",
      "In ministry and community service, he is ordained as a Reverend with Word of Life Christian Fellowship International, New York, U.S.A., licensed by Evangel Ministers Fellowship, U.S.A., and serves as Project Co-ordinator with Avalanche of Hope Foundation (NGO).",
      "A committed servant-leader, lover of God, and advocate for humanity, he remains deeply passionate about the unity, growth, and restoration of his alma mater."
    ],
    keyAttributes: [
      "Former Head Boy (Set 91) & Committed Servant-Leader",
      "Secretary General, Plateau Football Association (NFF Affiliate)",
      "Ordained Reverend & Licensed Minister (U.S.A.)",
      "Passionate about Unity, Growth & Restoration of Alma Mater"
    ],
    qualifications: [
      {
        period: "Theological Studies",
        qualification: "B.A. Pastoral Theology",
        institution: "Pastoral & Ministry Training"
      },
      {
        period: "Sports Administration",
        qualification: "Sports Management (Member, NIS)",
        institution: "National Institute for Sports, Lagos"
      },
      {
        period: "Higher Education",
        qualification: "Graduate of Public Administration",
        institution: "Plateau State Polytechnic"
      },
      {
        period: "Set 91",
        qualification: "Secondary Education (Head Boy)",
        institution: "Government College Pankshin"
      }
    ],
    experiences: [
      "Secretary General, Plateau Football Association (Affiliate of NFF, Abuja)",
      "Project Co-ordinator, Avalanche of Hope Foundation (NGO)",
      "Ordained Reverend, Word of Life Christian Fellowship International, New York, U.S.A.",
      "Licensed Minister, Evangel Ministers Fellowship, U.S.A."
    ],
    achievements: [
      "Head Boy, Government College Pankshin (Set 91)",
      "2nd National Vice President (VP2), POBA",
      "Member, National Institute for Sports (NIS)",
      "Dedicated humanitarian and youth development leader"
    ]
  },
  {
    id: "asst-sec",
    name: "Makwal Tamo Maren",
    title: "Surveyor, GIS Analyst & Remote Sensing Specialist",
    role: "Assistant Secretary General",
    image: "/makwal.jpeg",
    location: "Jos, Plateau State, Nigeria",
    education: "PGD Surveying & Geoinformatics (ATBU Bauchi) | M.Sc. GIS & Remote Sensing (In View)",
    tagline: "Assistant Secretary General, POBA | Chief Surveyor & Geospatial Consultant",
    shortBio:
      "Makwal Tamo Maren is a seasoned Surveyor, GIS Analyst, Remote Sensing specialist, and real estate practitioner with extensive experience across public infrastructure, land administration, and private consultancy. He serves as Assistant Secretary General of POBA.",
    fullBio: [
      "Makwal Tamo Maren is a seasoned Surveyor, GIS Analyst, Remote Sensing specialist, and real estate practitioner with extensive field and leadership experience across public infrastructure, land administration, property transactions, and private consultancy.",
      "He holds a degree from the Federal College of Land Resources Technology, Kuru (Jos, Plateau State) and a Postgraduate Diploma (PGD) in Surveying and Geoinformatics from Abubakar Tafawa Balewa University (ATBU), Bauchi, where he is currently pursuing a Master's degree in GIS and Remote Sensing.",
      "Over the course of his career, Makwal has delivered critical geospatial and surveying solutions across multiple high-impact organizations. In leadership and consultancy, he serves as Chief Surveyor for both Stag Survey Services (Plateau State branch) and Vo-Gak Consultants.",
      "In the public sector and development space, he contributed to the World Bank Property Enumeration Project, served as ad-hoc staff with the Plateau State Ministry of Lands, Survey and Town Planning, and executed contract engagements with the Federal Roads Maintenance Agency (FERMA) in Plateau State. Equipped to execute projects globally, his technical expertise spans cadastral, engineering, and hydrographic surveying, alongside advanced GIS spatial analysis and remote sensing.",
      "Beyond his technical practice, Makwal is an active leader in his professional and alumni communities, currently serving as the Publicity Secretary of the Nigerian Institution of Surveyors (NIS), Plateau State Branch, and the Assistant Secretary General of the Pankshin Old Boys Association (POBA). Makwal is happily married with children."
    ],
    keyAttributes: [
      "Cadastral, Engineering & Hydrographic Surveying",
      "Advanced GIS Spatial Analysis & Remote Sensing",
      "Publicity Secretary, NIS Plateau State Branch",
      "Assistant Secretary General, POBA"
    ],
    qualifications: [
      {
        period: "In Progress",
        qualification: "Master's Degree in GIS and Remote Sensing",
        institution: "Abubakar Tafawa Balewa University (ATBU), Bauchi"
      },
      {
        period: "Completed",
        qualification: "Postgraduate Diploma (PGD) in Surveying and Geoinformatics",
        institution: "Abubakar Tafawa Balewa University (ATBU), Bauchi"
      },
      {
        period: "Completed",
        qualification: "Degree in Land Resources / Surveying",
        institution: "Federal College of Land Resources Technology, Kuru, Jos"
      }
    ],
    experiences: [
      "Chief Surveyor, Stag Survey Services (Plateau State Branch)",
      "Chief Surveyor, Vo-Gak Consultants",
      "Contributor, World Bank Property Enumeration Project",
      "Ad-hoc Staff, Plateau State Ministry of Lands, Survey and Town Planning",
      "Contract Engagements, Federal Roads Maintenance Agency (FERMA), Plateau State"
    ],
    achievements: [
      "Assistant Secretary General, Pankshin Old Boys Association (POBA)",
      "Publicity Secretary, Nigerian Institution of Surveyors (NIS), Plateau State Branch",
      "Multi-sector geospatial, real estate, and infrastructure delivery"
    ]
  },
  {
    id: "finsec",
    name: "Rambon James Nimkwam",
    title: "B.Sc. Economics Education | Business Executive",
    role: "National Financial Secretary",
    image: "/finsec.jpg",
    phone: "+234 803 365 8511",
    email: "jamesrambon07@gmail.com",
    location: "No. 6t Dadin Kowa Last Gate, Jos, Plateau State",
    setOrClass: "Set 1992 – 1998 (Senior Secondary School)",
    education: "B.Sc. Economics Education, University of Jos",
    tagline: "Result-Oriented Financial Administrator & CEO of Jahnan Venture",
    shortBio:
      "Rambon James Nimkwam is a seasoned administrator and business executive with a strong background in Economics Education. An alumnus of Government College Pankshin (1992–1998), he oversees POBA's financial operations with transparency and precision.",
    fullBio: [
      "Rambon James Nimkwam was born on 19th April, 1979 and hails from Langtang North Local Government Area of Plateau State, Nigeria. He is married and resides in Jos.",
      "Rambon attended Government College Pankshin from September 1992 to June 1998 for his Senior Secondary School education, where he built a solid foundation of academic rigor and discipline.",
      "He proceeded to the University of Jos, graduating with a B.Sc. in Economics Education (Eco Edu) between 2009 and 2011, having previously completed his Primary School Leaving Certificate at Dadin Kowa Primary School, Jos (1986–1992).",
      "Professionally, Rambon serves as CEO of Jahnan Venture. He has extensive executive experience working with Local Government Multi-Purpose Cooperative Limited (Plateau State), Highland Bottling Company (Barkin Ladi), and LV Ventures.",
      "As National Financial Secretary of POBA, he brings immense diligence, adaptability, financial stewardship, and a collaborative spirit to the association."
    ],
    keyAttributes: [
      "Team player with high integrity and financial acumen",
      "Result-oriented and capable of performing under pressure",
      "Exceptional communication skills and adaptability",
      "Dedicated alumnus of Government College Pankshin (1992–1998)"
    ],
    qualifications: [
      {
        period: "Sept 1992 – June 1998",
        qualification: "Senior Secondary School Certificate",
        institution: "Government College Pankshin"
      },
      {
        period: "Sept 2009 – Sept 2011",
        qualification: "B.Sc. Economics Education (Eco Edu)",
        institution: "University of Jos, Plateau State"
      },
      {
        period: "Sept 1986 – July 1992",
        qualification: "Primary School Leaving Certificate",
        institution: "Dadin Kowa Primary School, Jos"
      }
    ],
    experiences: [
      "CEO, Jahnan Venture",
      "Local Government Multi-Purpose Cooperative Limited, Plateau State",
      "Highland Bottling Company, Barkin Ladi",
      "LV Ventures"
    ],
    referees: [
      {
        name: "Chief Nde John G. Gobak",
        title: "Former Secretary to the State Government (SSG), Plateau State",
        phone: "08037031564"
      },
      {
        name: "Mr. Sunday Domchak",
        title: "ICT Directorate, University of Jos",
        phone: "08035699188"
      },
      {
        name: "Mrs. Kaneng Nyam Helen",
        title: "Director of Finance & Supply (DFS), Plateau State Specialist Hospital (PSSH)",
        phone: "08037030845"
      }
    ]
  },
  {
    id: "treasurer",
    name: "Japheth Mafeng Pam",
    title: "Agricpreneur & Environmental Professional",
    role: "National Treasurer",
    image: "/treasurer.jpg",
    phone: "07039593950",
    location: "Bukuru, Jos, Plateau State, Nigeria",
    setOrClass: "POBA Set 2004/2005 (Head Boy)",
    education: "Studied Forestry Technology",
    tagline: "Former Head Boy (2004/2005) & Dynamic Agricpreneur",
    shortBio:
      "Japheth Mafeng Pam served as Head Boy of Government College Pankshin (Set 2004/2005). A trained Forestry Technology specialist and thriving Agricpreneur based in Bukuru, Jos, he manages POBA's treasury with prudence and visionary leadership.",
    fullBio: [
      "Japheth Mafeng Pam is an accomplished Agricpreneur and trained Forestry Technology professional based in Bukuru, Jos, Plateau State, Nigeria.",
      "During his time at Government College Pankshin, Japheth distinguished himself through academic merit and character, rising to become the Head Boy of the prestigious 2004/2005 Set.",
      "His background in Forestry Technology combines technical knowledge of sustainable environmental stewardship with commercial agribusiness enterprise.",
      "As National Treasurer of POBA, Japheth is committed to ensuring accountability, prudent financial management, and mobilizing resources for the transformative development of our alma mater."
    ],
    keyAttributes: [
      "Proven leadership as Former Head Boy (Set 2004/2005)",
      "Agricpreneurship and sustainable value chain creation",
      "Prudent fiscal management and transparent accountability",
      "Active mentor to young graduates and current students"
    ],
    qualifications: [
      {
        period: "Higher Education",
        qualification: "Forestry Technology",
        institution: "Specialized training in environmental & forestry science"
      },
      {
        period: "Set 2004/2005",
        qualification: "Secondary Education (Head Boy)",
        institution: "Government College Pankshin"
      }
    ],
    experiences: [
      "Agricpreneur & Commercial Agribusiness Founder, Bukuru, Jos",
      "National Treasurer, Pankshin Old Boys Association (POBA)",
      "Environmental & Forestry Stewardship Advocate"
    ],
    achievements: [
      "Head Boy, Government College Pankshin (2004/2005 Set)",
      "Specialized Degree in Forestry Technology",
      "Prominent Agricpreneur and Agribusiness Founder in Plateau State",
      "Custodian of POBA Treasury and Financial Mobilization"
    ]
  },
  {
    id: "pro",
    name: "Comrade Pam Musa, ANIPR",
    title: "Journalist & Public Relations Specialist",
    role: "National Publicity Secretary (PRO)",
    image: "/pamMusa.jpeg",
    location: "Plateau State, Nigeria",
    education: "Master's Degree in Mass Communication, University of Jos",
    tagline: "POBA PRO | Senior Correspondent, New Telegraph & NUJ Plateau Vice Chairman",
    shortBio:
      "Comrade Pam Musa, ANIPR is the National Publicity Secretary (PRO) of POBA and a seasoned journalist. He serves as Senior Correspondent of New Telegraph Newspaper Plateau, Vice Chairman of NUJ Plateau State Council, and won the 2025 PMYA Journalist of the Year Award.",
    fullBio: [
      "Comrade Pam Musa, ANIPR is the National Publicity Secretary (Public Relations Officer) of the Pankshin Old Boys Association (POBA) and a trained journalist with many years of professional experience.",
      "He serves as the Senior Correspondent of New Telegraph Newspaper in Plateau State and is the Vice Chairman of the Nigeria Union of Journalists (NUJ), Plateau State Council.",
      "Pam Musa is a recipient of the Journalist of the Year Award 2025 by the 11th Plateau Man of the Year Awards (PMYA), given in recognition of his outstanding professionalism, ethical journalism, and impactful contributions to the media landscape in Plateau State.",
      "Through credible reporting, people-focused storytelling, and consistent amplification of governance, development, and community issues, he has strengthened public awareness, promoted accountability, and upheld the core values of responsible journalism, contributing meaningfully to informed public discourse and democratic engagement across the state.",
      "He holds a Master's degree in Mass Communication from the prestigious University of Jos, Nigeria, alongside other professional courses and qualifications. A member of several professional bodies including the Nigerian Institute of Public Relations (ANIPR), Pam has also served in several leadership capacities at both church and community levels."
    ],
    keyAttributes: [
      "Journalist of the Year Award 2025 (11th PMYA)",
      "Ethical Journalism & People-Focused Storytelling",
      "Vice Chairman, NUJ Plateau State Council",
      "Church & Community Leadership Service"
    ],
    qualifications: [
      {
        period: "Postgraduate",
        qualification: "Master's Degree in Mass Communication",
        institution: "University of Jos, Nigeria"
      },
      {
        period: "Professional",
        qualification: "Associate, Nigerian Institute of Public Relations (ANIPR) & Media Certifications",
        institution: "Recognized Professional Bodies"
      }
    ],
    experiences: [
      "National Publicity Secretary (PRO), Pankshin Old Boys Association (POBA)",
      "Senior Correspondent, New Telegraph Newspaper (Plateau State)",
      "Vice Chairman, Nigeria Union of Journalists (NUJ), Plateau State Council",
      "Leadership & Service Roles at Church and Community Levels"
    ],
    achievements: [
      "Recipient, Journalist of the Year Award 2025 — 11th Plateau Man of the Year Awards (PMYA)",
      "Recognized for strengthening public awareness, accountability & democratic engagement",
      "Member of multiple professional communication and journalism bodies (ANIPR, NUJ)"
    ]
  },
  {
    id: "welfare",
    name: "Kopdorah Jerry Beduna",
    title: "Lecturer (English Unit) & Academic",
    role: "Welfare Secretary",
    image: "/welfare.jpeg",
    location: "Barkin Ladi, Plateau State, Nigeria",
    education: "Master's Degree (2013) & Graduate of English (2005), University of Jos",
    tagline: "Welfare Secretary, POBA (2024 – Date) | Lecturer, Plateau State Polytechnic",
    shortBio:
      "Kopdorah Jerry Beduna has served as Welfare Secretary of POBA since 2024. An English scholar with two degrees from the University of Jos (2005, 2013), he is presently a lecturer in the Department of General Studies (English Unit) at Plateau State Polytechnic, Barkin Ladi.",
    fullBio: [
      "Kopdorah Jerry Beduna is the Welfare Secretary of the Pankshin Old Boys Association (POBA), a position he has held from 2024 till date, championing the well-being, camaraderie, and mutual support of members across all graduating sets.",
      "He graduated from the prestigious University of Jos in 2005 from the Department of English, before proceeding for his mandatory one-year National Youth Service Corps (NYSC) in Bayelsa State.",
      "Driven by a strong commitment to academic advancement, he returned to the University of Jos where he bagged his Master's Degree in 2013.",
      "Presently, Kopdorah Jerry Beduna is a lecturer in the Department of General Studies (English Unit) at Plateau State Polytechnic, Barkin Ladi, where he mentors students and contributes to higher education in Plateau State."
    ],
    keyAttributes: [
      "Dedicated POBA Welfare Stewardship (2024 – Date)",
      "University of Jos Alumnus (2005 & 2013)",
      "Higher Education Lecturer & Student Mentor",
      "Strong Commitment to Alumni Brotherhood & Support"
    ],
    qualifications: [
      {
        period: "2013",
        qualification: "Master's Degree",
        institution: "University of Jos, Plateau State"
      },
      {
        period: "NYSC (1 Year)",
        qualification: "National Youth Service Corps",
        institution: "Bayelsa State, Nigeria"
      },
      {
        period: "2005",
        qualification: "Graduate, Department of English",
        institution: "University of Jos, Plateau State"
      }
    ],
    experiences: [
      "Welfare Secretary, Pankshin Old Boys Association (POBA) (2024 – Date)",
      "Lecturer, Department of General Studies (English Unit), Plateau State Polytechnic, Barkin Ladi",
      "National Youth Service Corps (NYSC), Bayelsa State"
    ],
    achievements: [
      "Serving POBA Welfare Secretary since 2024",
      "Master's Degree Holder, University of Jos (2013)",
      "Academic Educator at Plateau State Polytechnic, Barkin Ladi"
    ]
  },
  {
    id: "auditor",
    name: "Cosmos Luetkerem Anlong",
    title: "Judicial Service Professional | Plateau State Judiciary",
    role: "Auditor General",
    image: "/audit.jpeg",
    location: "Plateau State, Nigeria",
    tagline: "POBA Auditor General | Plateau State Judiciary",
    shortBio:
      "Cosmos Luetkerem Anlong serves as the Auditor General of POBA. Hailing from Plateau State, he works with the Plateau State Judiciary and brings diligence, integrity, and accountability to the association's financial oversight.",
    fullBio: [
      "Cosmos Luetkerem Anlong is a proud alumnus of Government College Pankshin and serves as the Auditor General of the Pankshin Old Boys Association (POBA).",
      "Originally from Plateau State, he currently works with the Plateau State Judiciary, bringing discipline, institutional diligence, and a strong sense of fairness and transparency to his professional duties.",
      "As POBA Auditor General, Cosmos is dedicated to upholding transparent financial oversight, accountability, and sound governance across the association's records and initiatives."
    ],
    keyAttributes: [
      "POBA Auditor General",
      "Alumnus of Government College Pankshin",
      "Service with the Plateau State Judiciary",
      "Commitment to Transparency & Financial Oversight"
    ],
    experiences: [
      "Auditor General, Pankshin Old Boys Association (POBA)",
      "Staff, Plateau State Judiciary"
    ],
    achievements: [
      "Alumnus, Government College Pankshin",
      "Serving Auditor General, POBA",
      "Public Service with Plateau State Judiciary"
    ]
  }
];

export const COLLEGE_INFO = {
  name: "Government College Pankshin",
  associationName: "Pankshin Old Boys Association",
  acronym: "POBA",
  motto: "Knowledge is Light",
  establishedYear: 1960,
  location: "Pankshin, Plateau State, Nigeria",
  liaisonOffice: "Jos Liaison Secretariat, Plateau State",
  email: "info@poba.org.ng",
  phone: "+234 803 365 8511 / 07039593950",
  mission:
    "To unite all alumni of Government College Pankshin in fostering lifelong brotherhood, championing academic and infrastructural excellence at our alma mater, and empowering the next generation through mentorship, scholarships, and sustainable development.",
  vision:
    "To be a premier alumni community recognized globally for integrity, impactful philanthropy, and transformative leadership that keeps the torch of 'Knowledge is Light' burning brightly.",
  coreValues: [
    {
      title: "Brotherhood & Unity",
      description: "Fostering an unbreakable bond across all graduating sets and chapters worldwide."
    },
    {
      title: "Academic & Professional Excellence",
      description: "Cultivating highest standards of scholarship, research, and career achievement."
    },
    {
      title: "Service to Alma Mater",
      description: "Giving back through infrastructure revamping, modern laboratory equipment, and learning aids."
    },
    {
      title: "Mentorship & Empowerment",
      description: "Guiding current students and young alumni to achieve their full potential."
    },
    {
      title: "Integrity & Transparency",
      description: "Upholding absolute accountability in leadership and association governance."
    }
  ]
};

export interface BankAccount {
  id: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  currency: string;
  purpose: string;
}

export const POBA_BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "general",
    bankName: "First Bank Nigeria Limited",
    accountName: "Pankshin Old Boys Association",
    accountNumber: "2050026641",
    currency: "NGN",
    purpose: "General payment platform for set dues"
  },
  {
    id: "usd",
    bankName: "First Bank Nigeria Limited",
    accountName: "Pankshin Old Boys Association (USD)",
    accountNumber: "2050026737",
    currency: "USD",
    purpose: "Domiciliary account in US Dollars"
  },
  {
    id: "endowment",
    bankName: "First Bank Nigeria Limited",
    accountName: "Pankshin Old Boys Association Endowment",
    accountNumber: "2050026823",
    currency: "NGN",
    purpose: "Projects such as renovation of swimming pool, campus infrastructure, etc."
  }
];
