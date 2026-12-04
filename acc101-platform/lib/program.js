'use strict';

// The platform's programs: each is one ordered sequence of courses.
//  - HVAC/R Technology: sequenced after Ferris State University's HVACR
//    Technology (AAS) major courses.
//  - Plumbing & Pipefitting: modeled on Thaddeus Stevens College of
//    Technology's Plumbing Technology (AAS) + NCCER Plumbing Levels 1-4.
//  - General Business: modeled on Ferris State University's College of
//    Business Business Administration B.S. (BUAD-BS) + College of Business
//    minors; ACC 101 is reused as its Step 2 accounting foundation.
//  - Economics: modeled on Grand Valley State University's Economics
//    B.A./B.S. (Seidman College of Business) with Ferris State University's
//    B.S. Economics as a continuity layer.
//  - Automotive Service Technology: modeled on Ferris State University's
//    Automotive Service Technology (AAS) with the Sustainable
//    Transportation Service (AAS) for hybrid and electric vehicles;
//    prepares for the ASE A1-A9, L1, and L3 certification tests.
//  - American Sign Language: modeled on Lansing Community College's
//    Sign Language Interpreter program with Gallaudet University as the
//    continuity layer; prepares for the ASLPI proficiency interview.
//  - General Construction: modeled on Iowa Lakes Community College's
//    Construction Technology Management (AAS) with Ferris State
//    University's Construction Management (B.S.) as the continuity layer;
//    prepares for NCCER Core, Carpentry/Welding/HEO Level 1, OSHA 10/30,
//    and ACI Concrete Flatwork Finisher.
//  - Electrical: modeled on Thaddeus Stevens College of Technology's
//    Electrical Technology (AAS) with Ferris State University's
//    Industrial Automation Engineering Technology (AAS) as the continuity
//    layer; prepares for the Michigan journeyman and master electrician
//    exams, NCCER Electrical Levels 1-4, and the NABCEP PV Associate exam.
//  - English: modeled on Grand Valley State University's English B.A.
//    (Language & Literature emphasis) with Lansing Community College's
//    Literature A.A. as the continuity layer; ends in a writing portfolio
//    and research-paper capstone with two comprehensive exams, plus an
//    optional CLEP College Composition tracker.
// Courses outside these lists are standalone and are never
// numbered into a program.
//
// PROGRAM_NAME / PROGRAM_ORDER / PREREQS keep their original meaning (the
// HVAC/R program) so existing callers keep working; PROGRAMS is the
// per-program source of truth.

const PROGRAMS = [
  {
    name: 'HVAC/R Technology program',
    slug: 'hvac-r-technology',
    order: [
      'hvac101',
      'hvac102',
      'hvac111',
      'hvac117',
      'hvac127',
      'hvac132',
      'hvac207',
      'hvac208',
      'hvac235',
      'hvac245',
      'hvac-cert-prep',
    ],
    // Prerequisite guidance where the Ferris sequence has one: each course builds
    // directly on the listed earlier course.
    prereqs: {
      hvac102: 'hvac101',
      hvac117: 'hvac111',
      hvac127: 'hvac117',
      hvac235: 'hvac132',
    },
    blurb:
      'Eleven courses taken in order, sequenced after Ferris State ' +
      'University\u2019s HVACR Technology (AAS) major courses \u2014 from refrigeration ' +
      'fundamentals to a certification-prep capstone that readies you for the real EPA 608 ' +
      'and NATE exams.',
  },
  {
    name: 'Plumbing & Pipefitting program',
    slug: 'plumbing-pipefitting',
    order: [
      'plb101',
      'plb102',
      'plb111',
      'plb112',
      'plb121',
      'plb122',
      'plb131',
      'plb132',
      'plb201',
      'plb202',
      'plb203',
      'plb-cert-prep',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as
    // hvac-cert-prep); the final-step banner covers it.
    prereqs: {
      plb102: 'plb101',
      plb121: 'plb111',
      plb201: 'plb122',
      plb203: 'plb201',
    },
    blurb:
      'Twelve courses taken in order, modeled on Thaddeus Stevens College of ' +
      'Technology\u2019s Plumbing Technology (AAS) and the NCCER Plumbing Levels 1\u20134 ' +
      'curriculum \u2014 from the trade, tools, and safety to a certification-prep ' +
      'capstone that readies you for the Michigan journeyman license, NCCER, and ' +
      'ASSE certification.',
  },
  {
    name: 'General Business program',
    slug: 'general-business',
    order: [
      'bus101',
      'acc101',
      'acc102',
      'bus121',
      'bus131',
      'mgt101',
      'mkt101',
      'fin101',
      'bus201',
      'mgt201',
      'bus211',
      'bus221',
      'bus-capstone',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as
    // hvac-cert-prep and plb-cert-prep); the final-step banner covers it.
    prereqs: {
      acc102: 'acc101',
      fin101: 'acc102',
      bus201: 'bus121',
      mgt201: 'bus121',
      bus221: 'mgt101',
    },
    blurb:
      'Thirteen courses taken in order, modeled on Ferris State University\u2019s ' +
      'College of Business Business Administration B.S. (BUAD-BS) plus its minors ' +
      '\u2014 from an introduction to business, with ACC 101 as the accounting ' +
      'foundation, to a business-plan capstone.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When your business ' +
      'plan is finished and the certification tracker on this page shows READY for the ' +
      'credentials you want, book the real exams through the approved providers listed there.',
  },
  {
    name: 'Economics program',
    slug: 'economics',
    order: [
      'eco101',
      'eco102',
      'eco103',
      'eco111',
      'eco121',
      'eco131',
      'eco201',
      'eco202',
      'eco211',
      'eco221',
      'eco231',
      'eco241',
      'eco-capstone',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as
    // hvac-cert-prep, plb-cert-prep, and bus-capstone); the final-step
    // banner covers it.
    prereqs: {
      eco102: 'eco101',
      eco103: 'eco101',
      eco201: 'eco102',
      eco202: 'eco103',
      eco131: 'eco121',
      eco221: 'eco121',
    },
    blurb:
      'Thirteen courses taken in order, modeled on Grand Valley State ' +
      'University\u2019s Economics B.A./B.S. (Seidman College of Business) with ' +
      'Ferris State University\u2019s B.S. Economics as a continuity layer \u2014 ' +
      'from an introduction to economics, with personal finance, microeconomics, ' +
      'macroeconomics, statistics, data analytics, and econometrics, to a ' +
      'research-project capstone.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When your research ' +
      'paper is finished and the certification tracker on this page shows READY for ' +
      'Bloomberg Market Concepts, you have completed the program. Economics has no ' +
      'license to practice; the paper and your comprehensive exam scores are the takeaway.',
  },
  {
    name: 'Automotive Service Technology program',
    slug: 'automotive-service-technology',
    order: [
      'ase-a1',
      'ase-a6',
      'ase-a2',
      'ase-a3',
      'ase-a4',
      'ase-a5',
      'ase-a7',
      'ase-a8',
      'ase-a9',
      'ase-l1',
      'ase-l3',
      'ase-cert-prep',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. A6 sits second because electrical diagnosis underpins
    // almost everything after it, especially A8. L1 and L3 are ASE rules,
    // not just guidance: L1 requires A8 passed to register, L3 requires A6
    // and A8 passed to register (each maps to one slug here; the other
    // prerequisite is stated in the course description). The capstone has
    // no PREREQS entry (same as the other capstones); the final-step
    // banner covers it.
    prereqs: {
      'ase-a6': 'ase-a1',
      'ase-a2': 'ase-a1',
      'ase-a3': 'ase-a1',
      'ase-a8': 'ase-a6',
      'ase-a9': 'ase-a8',
      'ase-l1': 'ase-a8',
      'ase-l3': 'ase-a8',
    },
    blurb:
      'Twelve courses taken in order, modeled on Ferris State University\u2019s ' +
      'Automotive Service Technology (AAS) with the Sustainable Transportation ' +
      'Service (AAS) for hybrid and electric vehicles \u2014 from engine repair ' +
      'and electrical systems to a certification-prep capstone that readies you ' +
      'for the ASE A1\u2013A9, L1, and L3 tests.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When the ' +
      'certification tracker on this page shows READY for the credentials you ' +
      'want, book the real exams through ASE at a Prometric center. Passing ' +
      'the tests is only half the credential \u2014 ASE also needs your ' +
      'documented work experience.',
  },
  {
    name: 'American Sign Language program',
    slug: 'american-sign-language',
    order: [
      'asl101',
      'asl102',
      'asl103',
      'asl104',
      'asl111',
      'asl112',
      'asl121',
      'asl122',
      'asl131',
      'asl132',
      'asl141',
      'asl-capstone',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. asl141 also builds on asl131 (expressive and
    // receptive fluency); the map holds one slug per course, so that
    // second prerequisite is stated in the course description. The
    // capstone has no PREREQS entry (same as the other capstones); the
    // final-step banner covers it.
    prereqs: {
      asl102: 'asl101',
      asl103: 'asl102',
      asl104: 'asl103',
      asl111: 'asl101',
      asl121: 'asl102',
      asl122: 'asl121',
      asl131: 'asl104',
      asl132: 'asl122',
      asl141: 'asl104',
    },
    blurb:
      'Twelve courses taken in order, modeled on Lansing Community ' +
      'College\u2019s Sign Language Interpreter program with Gallaudet ' +
      'University as the continuity layer \u2014 from your first signs, with ' +
      'no prior knowledge assumed, to a fluency-review capstone that ' +
      'readies you for the ASLPI proficiency interview.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When the ' +
      'readiness tracker on this page shows READY, you have done the ' +
      'preparation work for the ASLPI interview \u2014 but only Gallaudet\u2019s ' +
      'live interview can rate your proficiency, and only certification ' +
      '(BEI in Michigan) qualifies you to work as an interpreter.',
  },
  {
    name: 'General Construction program',
    slug: 'general-construction',
    order: [
      'con101',
      'con102',
      'con103',
      'con104',
      'con105',
      'con106',
      'con107',
      'con108',
      'con109',
      'con110',
      'con111',
      'con112',
      'con113',
      'con114',
      'con301',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      con102: 'con101',
      con103: 'con102',
      con106: 'con103',
      con107: 'con106',
      con108: 'con107',
      con110: 'con104',
      con112: 'con105',
      con113: 'con110',
      con114: 'con105',
    },
    blurb:
      'Fifteen courses taken in order, modeled on Iowa Lakes Community ' +
      'College\u2019s Construction Technology Management (AAS) with Ferris State ' +
      'University\u2019s Construction Management (B.S.) as the continuity layer ' +
      '\u2014 from the trade, tools, and safety through framing, concrete, ' +
      'finishing, equipment, welding, ironworking, and landscape and hardscape to a certification-prep capstone ' +
      'that readies you for NCCER, OSHA 10/30, and ACI Flatwork Finisher.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When the ' +
      'certification tracker on this page shows READY for the credentials you ' +
      'want, book the real exams through the approved providers listed there. ' +
      'The practice exams here do not grant credentials \u2014 NCCER tests are ' +
      'taken at accredited sponsors, the OSHA DOL card comes only from an ' +
      'authorized trainer, and the AWS Certified Welder test is a hands-on ' +
      'weld at an Accredited Test Facility.',
  },
  {
    name: 'Electrical program',
    slug: 'electrical',
    order: [
      'ele101',
      'ele102',
      'ele103',
      'ele104',
      'ele105',
      'ele106',
      'ele107',
      'ele108',
      'ele109',
      'ele110',
      'ele111',
      'ele112',
      'ele290',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      ele102: 'ele101',
      ele103: 'ele102',
      ele105: 'ele104',
      ele106: 'ele105',
      ele108: 'ele107',
      ele109: 'ele108',
      ele111: 'ele103',
      ele112: 'ele105',
    },
    blurb:
      'Thirteen courses taken in order, modeled on Thaddeus Stevens College ' +
      'of Technology\u2019s Electrical Technology (AAS) with Ferris State ' +
      'University\u2019s Industrial Automation Engineering Technology (AAS) as ' +
      'the continuity layer \u2014 from DC and AC theory through the NEC, ' +
      'residential and commercial wiring, motors, controls, PLCs, and solar ' +
      'to a certification-prep capstone that readies you for the Michigan ' +
      'journeyman and master electrician exams, NCCER Electrical Levels 1\u20134, ' +
      'and the NABCEP PV Associate exam.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When the ' +
      'certification tracker on this page shows READY for the credentials you ' +
      'want, book the real exams through the approved providers listed there. ' +
      'The practice exams here do not grant credentials or licenses \u2014 ' +
      'Michigan exams are scheduled through PSI, NCCER tests are taken at ' +
      'accredited sponsors, and the NABCEP PV Associate exam passes at a ' +
      'scaled score of 65, not a percentage.',
  },
  {
    name: 'English program',
    slug: 'english',
    order: [
      'eng101',
      'eng102',
      'eng103',
      'eng104',
      'eng105',
      'eng106',
      'eng107',
      'eng108',
      'eng109',
      'eng110',
      'eng111',
      'eng112',
      'eng495',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      eng102: 'eng101',
      eng103: 'eng102',
      eng105: 'eng104',
      eng106: 'eng105',
      eng107: 'eng106',
      eng108: 'eng107',
      eng109: 'eng108',
      eng110: 'eng106',
      eng111: 'eng110',
      eng112: 'eng103',
    },
    blurb:
      'Thirteen courses taken in order, modeled on Grand Valley State ' +
      'University\u2019s English B.A. (Language & Literature emphasis) with ' +
      'Lansing Community College\u2019s Literature A.A. as the continuity ' +
      'layer \u2014 from reading and writing foundations through composition, ' +
      'grammar, rhetoric, and literature to creative and technical writing, ' +
      'ending in a capstone built on a writing portfolio, a research paper, ' +
      'and two comprehensive exams. The app\u2019s course numbers are its own, ' +
      'not the colleges\u2019, and the program has no foreign-language ' +
      'requirement: it teaches English reading and writing, not a full B.A.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When the ' +
      'tracker on this page shows READY for the pieces you want, the ' +
      'portfolio and paper are yours to keep and show: the comprehensive ' +
      'exams here are the app\u2019s own benchmarks, not an external pass ' +
      'mark, and completing this program grants no college credit, degree, ' +
      'or license. CLEP College Composition credit, if pursued, is granted ' +
      'by your target college, not by this app.',
  },
  {
    name: 'General Medical program',
    slug: 'medical',
    order: [
      'med101',
      'med102',
      'med103',
      'med104',
      'med105',
      'med106',
      'med107',
      'med108',
      'med109',
      'med110',
      'med111',
      'med112',
      'med113',
      'med201',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      med102: 'med101',
      med103: 'med102',
      med104: 'med101',
      med105: 'med101',
      med106: 'med105',
      med107: 'med106',
      med108: 'med106',
      med109: 'med108',
      med110: 'med104',
      med111: 'med101',
      med112: 'med111',
      med113: 'med103',
    },
    blurb:
      'Fourteen courses taken in order, modeled on Lansing Community ' +
      'College\u2019s Emergency Medical Services A.A.S. and Basic EMT ' +
      'Certificate with Sacramento City College\u2019s Pre-Health ' +
      'Occupations A.S. and North Hennepin Community College\u2019s ' +
      'Nutrition A.S. as the continuity layer \u2014 from healthcare ' +
      'foundations, anatomy and physiology, and medical terminology ' +
      'through first aid and CPR, EMT airway, trauma, medical, and ' +
      'special-populations care, pharmacology basics, and two nutrition ' +
      'courses and a sports science course to a capstone that readies you ' +
      'for the NREMT EMT cognitive exam, the NASM Certified Nutrition ' +
      'Coach exam, and the ACSM Certified Exercise Physiologist, NSCA ' +
      'Certified Strength and Conditioning Specialist, and NASM Corrective ' +
      'Exercise Specialist exams. This program ' +
      'teaches knowledge only and certifies no one: it is not a ' +
      'state-approved EMT course, it provides no clinical hours or ' +
      'skills verification, and completing it does not make anyone an ' +
      'EMT, a nutrition coach, or a healthcare professional.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When the ' +
      'certification tracker on this page shows READY for the credentials ' +
      'you want, book the real exams through the approved providers ' +
      'listed there. The practice exams here do not grant credentials or ' +
      'licenses \u2014 the real NREMT EMT exam is computer-adaptive with ' +
      'no percentage pass mark (it passes at a scaled score of 950 on a ' +
      '100\u20131500 scale), real EMT certification also needs a ' +
      'state-approved course with skills verification plus a state ' +
      'license, and the AHA BLS Provider eCard needs an in-person ' +
      'hands-on skills session.',
  },
  {
    name: 'Computer program',
    slug: 'computer',
    order: [
      'cmp101',
      'cmp102',
      'cmp103',
      'cmp104',
      'cmp105',
      'cmp106',
      'cmp107',
      'cmp113',
      'cmp114',
      'cmp110',
      'cmp111',
      'cmp112',
      'cmp199',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      cmp102: 'cmp101',
      cmp103: 'cmp102',
      cmp104: 'cmp103',
      cmp105: 'cmp103',
      cmp106: 'cmp101',
      cmp107: 'cmp106',
      cmp113: 'cmp105',
      cmp114: 'cmp107',
      cmp110: 'cmp101',
      cmp111: 'cmp101',
      cmp112: 'cmp110',
    },
    blurb:
      'Thirteen courses taken in order, modeled on Ferris State ' +
      'University’s Computer Information Systems A.A.S. with the ' +
      'Computer Information Technology A.A.S. for the hardware, operating ' +
      'system, and networking half — from computer basics and Python ' +
      'programming through web and app development, databases, hardware ' +
      'and troubleshooting, operating systems and networking, data ' +
      'analysis and spreadsheets, cloud, AI and automation tools, ' +
      'graphic design basics, and cybersecurity to a portfolio studio ' +
      'and a capstone that preps you for CompTIA A+ (220-1201 / ' +
      '220-1202) with data and cloud/AI practice exams. This program ' +
      'teaches knowledge only and certifies no one: the app cannot run ' +
      'or grade code, and the real A+ exams are taken at Pearson VUE.',
    capstoneLine:
      'This is the final step of the program — the capstone. When the ' +
      'certification tracker on this page shows READY for the credentials ' +
      'you want, book the real A+ exams through Pearson VUE. The practice ' +
      'exams here do not grant credentials or licenses — the real A+ exams ' +
      'pass at 675 (Core 1) and 700 (Core 2) on a 100–900 scaled scale, ' +
      'the data and cloud/AI practice exams use a flagged 70% practice ' +
      'benchmark, and the portfolio project is self-shipped work the app ' +
      'cannot grade.',
  },
  {
    name: 'Engineering program',
    slug: 'engineering',
    order: [
      'egr101',
      'egr102',
      'egr103',
      'egr104',
      'egr105',
      'egr106',
      'egr107',
      'egr108',
      'egr109',
      'egr110',
      'egr111',
      'egr112',
      'egr290',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      egr102: 'egr101',
      egr103: 'egr102',
      egr104: 'egr103',
      egr105: 'egr104',
      egr106: 'egr105',
      egr107: 'egr106',
      egr108: 'egr107',
      egr109: 'egr108',
      egr110: 'egr109',
      egr111: 'egr110',
      egr112: 'egr111',
    },
    blurb:
      'Thirteen courses taken in order, modeled on Springfield Technical ' +
      'Community College\u2019s Mechanical Engineering Technology A.S. with ' +
      'Greenville Technical College\u2019s Mechatronics Technology A.A.S. as ' +
      'the continuity layer and Ferris State University\u2019s Mechanical ' +
      'Engineering Technology B.S. and Electrical Engineering and Automation ' +
      'Technology B.S. for the degree-path depth — from engineering ' +
      'foundations, statics, dynamics, and mechanics of materials through ' +
      'thermodynamics, fluids, electrical fundamentals, digital systems and ' +
      'PLCs, engineering economics, CAD, machine design, and ' +
      'instrumentation and control to a capstone that preps you for the FE ' +
      'exam (Mechanical or Electrical & Computer), the Certified SOLIDWORKS ' +
      'Associate (CSWA) exam, and PMMI mechatronics practice, plus a ' +
      'self-built design project. This program teaches knowledge only and ' +
      'certifies no one: the app cannot grade live CAD modeling, PLC ' +
      'programs, circuits, or physical builds, and this program is not a ' +
      'degree and does not lead to licensure.',
    capstoneLine:
      'This is the final step of the program — the capstone. When the ' +
      'certification tracker on this page shows READY for the credentials ' +
      'you want, book the real exams through the approved providers ' +
      'listed there. The practice exams here do not grant credentials or ' +
      'licenses — the real FE exam has 110 questions (100 scored and 10 ' +
      'unscored), costs $225, and NCEES publishes no passing score, the ' +
      'real CSWA exam passes at 165 out of 240 points with live modeling ' +
      'in SOLIDWORKS, and the design project is self-built work the app ' +
      'cannot grade.',
  },
  {
    name: 'Christianity program',
    slug: 'christianity',
    order: [
      'chr101',
      'chr102',
      'chr103',
      'chr104',
      'chr111',
      'chr112',
      'chr121',
      'chr122',
      'chr131',
      'chr132',
      'chr141',
      'chr142',
      'chr201',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      chr102: 'chr101',
      chr103: 'chr102',
      chr104: 'chr103',
      chr111: 'chr101',
      chr112: 'chr111',
      chr121: 'chr101',
      chr122: 'chr121',
      chr131: 'chr122',
      chr132: 'chr122',
      chr141: 'chr131',
      chr142: 'chr141',
    },
    blurb:
      'Thirteen courses taken in order — from who God is and how to study ' +
      'the Bible, through Old and New Testament surveys and church history, ' +
      'to the Catholic Church, the Reformation, Lutheran and Reformed ' +
      'theology, and Baptist and non-denominational churches, ending in a ' +
      'capstone of comprehensive exams and a research project. Each ' +
      'tradition is taught first in its own words from its own sources, ' +
      'then compared fairly. This program teaches knowledge only: it makes ' +
      'no one a member of any church and grants no college credit, degree, ' +
      'ordination, or ministry license.',
    capstoneLine:
      'This is the final step of the program — the capstone. When the ' +
      'tracker on this page shows READY for the pieces you want, the ' +
      'research project and Bible-study plan are yours to keep: the ' +
      'comprehensive exams here are the app’s own benchmarks, not an ' +
      'external pass mark, and completing this program grants no college ' +
      'credit, degree, ordination, or ministry license.',
  },
  {
    name: 'Art program',
    slug: 'art',
    order: [
      'art101',
      'art102',
      'art103',
      'art111',
      'art112',
      'art113',
      'art121',
      'art122',
      'art131',
      'art132',
      'art141',
      'art142',
      'art201',
    ],
    // Prerequisite guidance: each course builds directly on the listed
    // earlier course. The capstone has no PREREQS entry (same as the
    // other capstones); the final-step banner covers it.
    prereqs: {
      art102: 'art101',
      art103: 'art102',
      art111: 'art101',
      art112: 'art111',
      art113: 'art111',
      art121: 'art112',
      art122: 'art113',
      art131: 'art101',
      art132: 'art131',
      art141: 'art132',
      art142: 'art122',
    },
    blurb:
      'Thirteen courses taken in order — from drawing foundations, ' +
      'figure and portrait drawing, animals, nature, and still life, ' +
      'through color and composition, watercolor and acrylic painting, ' +
      'landscapes, portraits, and still lifes, to hand-built and ' +
      'wheel-thrown pottery, glazing and kiln practice, mixed media, ' +
      'and a portfolio capstone. This program teaches technique and ' +
      'checks knowledge only: the app cannot see or grade your ' +
      'drawings, paintings, or pots, pottery needs real clay, tools, ' +
      'and kiln access through a studio, and completing it grants no ' +
      'college credit or degree.',
    capstoneLine:
      'This is the final step of the program — the capstone. When the ' +
      'tracker on this page shows READY for the pieces you want, the ' +
      'portfolio is yours to keep and show: the comprehensive exams ' +
      'here are the app’s own benchmarks, not an external pass mark, ' +
      'the app cannot verify your artwork, and completing this ' +
      'program grants no college credit or degree.',
  },
  {
    name: 'Graphic Design & Video Editing program',
    slug: 'graphic-design-video-editing',
    order: [
      'ado101',
      'ado102',
      'ado103',
      'ado104',
      'ado105',
      'ado106',
      'ado107',
      'ado108',
      'ado109',
      'ado110',
      'ado111',
      'ado112',
      'ado113',
      'ado114',
      'ado115',
      'ado201',
    ],
    prereqs: {
      ado102: 'ado101',
      ado103: 'ado102',
      ado104: 'ado101',
      ado105: 'ado104',
      ado106: 'ado102',
      ado107: 'ado101',
      ado108: 'ado107',
      ado109: 'ado107',
      ado110: 'ado109',
      ado111: 'ado107',
      ado112: 'ado109',
      ado113: 'ado101',
      ado114: 'ado101',
      ado115: 'ado101',
    },
    blurb:
      'Sixteen courses taken in order — graphic design foundations and ' +
      'the Creative Cloud workflow, Photoshop I–II, Illustrator, InDesign, ' +
      'Lightroom and Photoshop Express, Premiere Pro I–II, After Effects ' +
      'I–II, Audition and Media Encoder, Animate and Character Animator, ' +
      'Fresco, Capture, Express and Firefly, Acrobat and PDF tools, and ' +
      'Dreamweaver web basics — ending in a portfolio capstone with Adobe ' +
      'Certified Professional practice prep. Adobe apps are paid ' +
      'subscriptions, this program teaches knowledge only and certifies ' +
      'no one: the app cannot grade creative work, and the real Adobe ' +
      'exams are live-in-the-app tests taken through Certiport.',
    capstoneLine:
      'This is the final step of the program — the capstone. When the ' +
      'tracker on this page shows READY for the Adobe exams you want, ' +
      'book the real exams through Certiport. The practice exams here do ' +
      'not grant credentials: the real Adobe Certified Professional exams ' +
      'are 50-minute live-in-the-app tests, the 70% figures here are ' +
      'flagged practice benchmarks, and the portfolio is self-shipped ' +
      'work the app cannot grade.',
  },
  {
    name: 'Psychology program',
    slug: 'psychology',
    order: [
      'psy101',
      'psy102',
      'psy103',
      'psy104',
      'psy105',
      'psy106',
      'psy107',
      'psy108',
      'psy109',
      'psy110',
      'psy111',
      'psy112',
      'psy201',
    ],
    prereqs: {
      psy102: 'psy101',
      psy103: 'psy102',
      psy104: 'psy101',
      psy105: 'psy101',
      psy106: 'psy101',
      psy107: 'psy101',
      psy108: 'psy101',
      psy109: 'psy106',
      psy110: 'psy109',
      psy111: 'psy101',
      psy112: 'psy107',
    },
    blurb:
      'Thirteen courses taken in order, modeled on the University of ' +
      'Michigan LSA Psychology major \u2014 introductory psychology and ' +
      'statistics first, then the breadth of the field: biopsychology and ' +
      'cognitive psychology, developmental psychology and psychopathology, ' +
      'and social and personality psychology, with research methods and ' +
      'lab-style data exercises throughout, ending in a capstone research ' +
      'proposal and comprehensive review. This program teaches psychology ' +
      'knowledge and research skills only: it grants no college credit or ' +
      'degree and licenses no one as a psychologist, counselor, or ' +
      'therapist \u2014 graduate training, supervised practice, and state ' +
      'licensure are later steps outside this app.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When the ' +
      'tracker on this page shows READY for the pieces you want, the ' +
      'research proposal is yours to keep: the comprehensive exams here ' +
      'are the app\u2019s own benchmarks, not an external pass mark, no ' +
      'certification exam exists for this program, and completing it ' +
      'grants no college credit, degree, or license to practice.',
  },
  {
    name: 'Construction Management program',
    slug: 'construction-management',
    order: [
      'cman101',
      'cman102',
      'cman103',
      'cman104',
      'cman105',
      'cman106',
      'cman107',
      'cman108',
      'cman109',
      'cman110',
      'cman111',
      'cman112',
      'cman201',
    ],
    prereqs: {
      cman102: 'cman101',
      cman103: 'cman102',
      cman104: 'cman101',
      cman105: 'cman102',
      cman106: 'cman104',
      cman107: 'cman102',
      cman108: 'cman107',
      cman109: 'cman107',
      cman110: 'cman101',
      cman111: 'cman108',
      cman112: 'cman101',
    },
    blurb:
      'Thirteen courses taken in order, modeled on Ferris State ' +
      'University\u2019s Construction Management (B.S.) program \u2014 ' +
      'construction practices and project delivery, plans and ' +
      'specifications, graphics and building information technology, ' +
      'materials, soils and foundations, surveying and field ' +
      'engineering, statics and structures, estimating, scheduling, ' +
      'contracts and administration, construction economics, and ' +
      'safety management, ending in a capstone estimate, schedule, ' +
      'and safety plan. This program teaches construction management ' +
      'knowledge only: it grants no college credit or degree and no ' +
      'license, OSHA card, or certification \u2014 real credentials ' +
      'and licenses are separate later steps outside this app.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. When ' +
      'the tracker on this page shows READY for the pieces you want, ' +
      'your estimate, schedule, and safety plan are yours to keep: ' +
      'the comprehensive exams here are the app\u2019s own benchmarks, ' +
      'not an external pass mark, and completing this program grants ' +
      'no college credit, degree, license, OSHA card, or ' +
      'certification.',
  },
  {
    name: 'Criminal Justice program',
    slug: 'criminal-justice',
    order: [
      'crj101',
      'crj102',
      'crj103',
      'crj104',
      'crj105',
      'crj106',
      'crj107',
      'crj108',
      'crj109',
      'crj110',
      'crj111',
      'crj112',
      'crj201',
    ],
    prereqs: {
      crj102: 'crj101',
      crj103: 'crj101',
      crj104: 'crj103',
      crj105: 'crj101',
      crj106: 'crj104',
      crj107: 'crj101',
      crj108: 'crj102',
      crj109: 'crj102',
      crj110: 'crj101',
      crj111: 'crj101',
      crj112: 'crj108',
    },
    blurb:
      'Thirteen courses taken in order, modeled on John Jay College ' +
      'of Criminal Justice (CUNY) \u2014 the American criminal justice ' +
      'system, criminology, criminal law, constitutional rights, ' +
      'police studies, courts and sentencing, corrections, research ' +
      'methods and statistics, crime prevention, ethics, forensics ' +
      'and cybercrime basics, and policy, ending in a research-' +
      'project capstone. This program teaches criminal justice ' +
      'knowledge only: it grants no college credit, degree, license, ' +
      'or certification and no law-enforcement authority \u2014 ' +
      'police and corrections careers require agency hiring, ' +
      'background checks, and academies as separate later steps.',
    capstoneLine:
      'This is the final step of the program \u2014 the capstone. ' +
      'When the tracker on this page shows READY, your research ' +
      'project is yours to keep: the comprehensive exams here are ' +
      'the app\u2019s own benchmarks, not an external pass mark, ' +
      'and completing this program grants no college credit, ' +
      'degree, license, certification, or law-enforcement ' +
      'authority.',
  },
];

const PROGRAM_NAME = PROGRAMS[0].name;
const PROGRAM_ORDER = PROGRAMS[0].order;
const PREREQS = PROGRAMS[0].prereqs;

const PLUMBING_PROGRAM_NAME = PROGRAMS[1].name;
const PLUMBING_PROGRAM_ORDER = PROGRAMS[1].order;
const PLUMBING_PREREQS = PROGRAMS[1].prereqs;

const BUSINESS_PROGRAM_NAME = PROGRAMS[2].name;
const BUSINESS_PROGRAM_ORDER = PROGRAMS[2].order;
const BUSINESS_PROGRAM_PREREQS = PROGRAMS[2].prereqs;

const ECON_PROGRAM_NAME = PROGRAMS[3].name;
const ECON_PROGRAM_ORDER = PROGRAMS[3].order;
const ECON_PROGRAM_PREREQS = PROGRAMS[3].prereqs;

const AUTO_PROGRAM_NAME = PROGRAMS[4].name;
const AUTO_PROGRAM_ORDER = PROGRAMS[4].order;
const AUTO_PROGRAM_PREREQS = PROGRAMS[4].prereqs;

const ASL_PROGRAM_NAME = PROGRAMS[5].name;
const ASL_PROGRAM_ORDER = PROGRAMS[5].order;
const ASL_PROGRAM_PREREQS = PROGRAMS[5].prereqs;

const CONSTRUCTION_PROGRAM_NAME = PROGRAMS[6].name;
const CONSTRUCTION_PROGRAM_ORDER = PROGRAMS[6].order;
const CONSTRUCTION_PROGRAM_PREREQS = PROGRAMS[6].prereqs;

const ELECTRICAL_PROGRAM_NAME = PROGRAMS[7].name;
const ELECTRICAL_PROGRAM_ORDER = PROGRAMS[7].order;
const ELECTRICAL_PROGRAM_PREREQS = PROGRAMS[7].prereqs;

const ENGINEERING_PROGRAM_NAME = PROGRAMS[11].name;
const ENGINEERING_PROGRAM_ORDER = PROGRAMS[11].order;
const ENGINEERING_PROGRAM_PREREQS = PROGRAMS[11].prereqs;

/**
 * Find the program a slug belongs to.
 * Returns null for standalone courses. Otherwise { program, index,
 * programIndex } where index is the 0-based position in that program's order.
 */
function programOf(slug) {
  for (let pi = 0; pi < PROGRAMS.length; pi += 1) {
    const program = PROGRAMS[pi];
    const index = program.order.indexOf(slug);
    if (index !== -1) return { program, index, programIndex: pi };
  }
  return null;
}

function programNameOf(slug) {
  const found = programOf(slug);
  return found ? found.program.name : null;
}

function stepOf(slug) {
  const found = programOf(slug);
  if (!found) return null;
  return {
    step: found.index + 1,
    total: found.program.order.length,
    programName: found.program.name,
    programIndex: found.programIndex,
  };
}

function nextSlug(slug) {
  const found = programOf(slug);
  if (!found || found.index === found.program.order.length - 1) return null;
  return found.program.order[found.index + 1];
}

function prereqSlug(slug) {
  const found = programOf(slug);
  return found ? (found.program.prereqs[slug] || null) : null;
}

/**
 * URL slug for a program page (/programs/<slug>). Every PROGRAMS entry
 * should carry an explicit `slug` field; the fallback derives one from the
 * name (lowercased, non-alphanumerics collapsed to '-', trailing '-program'
 * stripped) so a future entry without a slug still gets a stable URL.
 */
function programSlug(p) {
  if (p && typeof p.slug === 'string' && p.slug.length > 0) return p.slug;
  const name = p && p.name ? String(p.name) : 'program';
  let slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  slug = slug.replace(/-program$/, '');
  return slug || 'program';
}

/**
 * Find a program by its URL slug. Returns null when no program matches.
 * Otherwise { program, programIndex }.
 */
function programBySlug(slug) {
  if (typeof slug !== 'string' || !slug) return null;
  for (let pi = 0; pi < PROGRAMS.length; pi += 1) {
    if (programSlug(PROGRAMS[pi]) === slug) return { program: PROGRAMS[pi], programIndex: pi };
  }
  return null;
}

const DEFAULT_CAPSTONE_LINE =
  'This is the final step of the program — the capstone. When the certification ' +
  'tracker on this page shows READY, book the real exams through the approved ' +
  'providers listed there.';

/**
 * The final-step line for a program: its own capstoneLine when it has one
 * (the business capstone ends with a finished business plan, not a license),
 * otherwise the default license-tracker line.
 */
function capstoneLineOf(prog) {
  return (prog && prog.capstoneLine) || DEFAULT_CAPSTONE_LINE;
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * The "where you are in the program" banner for a course dashboard.
 * titleOf(slug) resolves a course title. Returns '' for non-program courses.
 */
function programBannerHtml(course, grade, titleOf) {
  const info = stepOf(course.slug);
  if (!info) return '';
  const lines = [
    '  <p class="eyebrow">Step ' + info.step + ' of ' + info.total + ' · ' + esc(info.programName) + '</p>',
  ];
  const pre = prereqSlug(course.slug);
  if (pre) {
    const preInfo = stepOf(pre);
    lines.push(
      '  <p>Prerequisite guidance: this course builds on <a href="/c/' + pre + '/dashboard">' +
      esc(titleOf(pre)) + '</a> (Step ' + (preInfo ? preInfo.step : '?') +
      '). Take that course first if you have not finished it.</p>'
    );
  }
  const perModule = (grade && grade.perModule) || [];
  const allDone = perModule.length >= 12 && perModule.every((pm) => pm && pm.done);
  const nxt = nextSlug(course.slug);
  if (nxt) {
    if (allDone) {
      lines.push(
        '  <p><strong>You finished this course.</strong> Next in the program: ' +
        '<a class="btn btn-small btn-gold" href="/c/' + nxt + '/dashboard">Step ' +
        (info.step + 1) + ': ' + esc(titleOf(nxt)) + '</a></p>'
      );
    } else {
      lines.push(
        '  <p>Next in the program after this course: <a href="/c/' + nxt + '/dashboard">' +
        esc(titleOf(nxt)) + '</a> (Step ' + (info.step + 1) + ').</p>'
      );
    }
  } else {
    // Per-program final-step line: the business capstone ends with a
    // finished business plan + optional credential exams, not a license.
    // Programs without a capstoneLine keep the original text.
    lines.push('  <p>' + esc(capstoneLineOf(PROGRAMS[info.programIndex])) + '</p>');
  }
  return '<section class="card program-banner">\n' + lines.join('\n') + '\n</section>\n';
}

module.exports = {
  PROGRAMS,
  PROGRAM_NAME,
  PROGRAM_ORDER,
  PREREQS,
  PLUMBING_PROGRAM_NAME,
  PLUMBING_PROGRAM_ORDER,
  PLUMBING_PREREQS,
  BUSINESS_PROGRAM_NAME,
  BUSINESS_PROGRAM_ORDER,
  BUSINESS_PROGRAM_PREREQS,
  ECON_PROGRAM_NAME,
  ECON_PROGRAM_ORDER,
  ECON_PROGRAM_PREREQS,
  AUTO_PROGRAM_NAME,
  AUTO_PROGRAM_ORDER,
  AUTO_PROGRAM_PREREQS,
  ASL_PROGRAM_NAME,
  ASL_PROGRAM_ORDER,
  ASL_PROGRAM_PREREQS,
  CONSTRUCTION_PROGRAM_NAME,
  CONSTRUCTION_PROGRAM_ORDER,
  CONSTRUCTION_PROGRAM_PREREQS,
  ELECTRICAL_PROGRAM_NAME,
  ELECTRICAL_PROGRAM_ORDER,
  ELECTRICAL_PROGRAM_PREREQS,
  ENGINEERING_PROGRAM_NAME,
  ENGINEERING_PROGRAM_ORDER,
  ENGINEERING_PROGRAM_PREREQS,
  programOf,
  programNameOf,
  stepOf,
  nextSlug,
  prereqSlug,
  programSlug,
  programBySlug,
  capstoneLineOf,
  programBannerHtml,
};
