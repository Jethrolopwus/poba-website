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
    achievements: [
      "Associate Professor of Economic Geology, University of Jos",
      "Pioneer Dean of Students Affairs, UAST Ihugh",
      "Lead Partner, Aga Geoscience Consulting",
      "Chair, Master Classes at Nigerian Gold & Gemstones Conferences Lagos"
    ]
  },
  {
    id: "finsec",
    name: "Rambon James Nimkwam",
    title: "B.Sc. Economics Education | Business Executive",
    role: "National Financial Secretary",
    image: "/finsec.jpg",
    phone: "+234 803 365 8311",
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
    achievements: [
      "Head Boy, Government College Pankshin (2004/2005 Set)",
      "Specialized Degree in Forestry Technology",
      "Prominent Agricpreneur and Agribusiness Founder in Plateau State",
      "Custodian of POBA Treasury and Financial Mobilization"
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
  phone: "+234 803 365 8311 / 07039593950",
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
