// Default content for the inner pages (About, Programs, Facilities, Teachers, Gallery, News, Events, Contact).
// Everything here is editable from Admin -> Other pages. The backend keeps a copy of this file
// (sunshine-backend/defaultPages.js) so new sections appear automatically for existing websites.
const U = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export default {
  // ---------- shared "call to action" band at the bottom of every inner page ----------
  cta: {
    title: 'Give your child a brighter tomorrow',
    text: 'Admissions are open. Visit the campus, meet our teachers and see why families have trusted Sunshine School since 2003.',
    buttonText: 'Apply for Admission',
    buttonLink: '/contact',
    secondText: 'Book a Campus Visit',
    secondLink: '/#visit'
  },

  // ---------- About page ----------
  aboutInfo: {
    eyebrow: 'Our Story',
    image2: U('photo-1497633762265-9d179a990aa6', 700),
    valuesTitle: 'Our Core Values',
    valuesSubtitle: 'Six simple ideas that guide every class, every activity and every decision we take.',
    journeyTitle: 'Our Journey',
    journeySubtitle: 'From a few classrooms in 2003 to one of the most trusted schools in the city.',
    affiliationsTitle: 'Recognitions & Affiliations',
    affiliationsSubtitle: 'Trusted by parents, recognised by education boards and partners.'
  },
  aboutValues: [
    { icon: '💡', title: 'Curiosity', text: 'We encourage children to ask questions, explore ideas and learn by doing.' },
    { icon: '🤝', title: 'Respect', text: 'Every child, teacher and parent is treated with kindness and dignity.' },
    { icon: '🎯', title: 'Excellence', text: 'We set high standards in studies, sports and the arts, and help every child reach them.' },
    { icon: '🌱', title: 'Growth', text: 'Mistakes are part of learning. We celebrate effort and progress, not just results.' },
    { icon: '🛡️', title: 'Integrity', text: 'Honesty and responsibility are taught in every classroom and lived by every adult.' },
    { icon: '🌍', title: 'Community', text: 'We work as one family with parents and give back to the city we belong to.' }
  ],
  aboutMilestones: [
    { year: '2003', title: 'School founded', text: 'Sunshine School opened its doors on 4 July 2003 with a handful of classrooms and a big dream.' },
    { year: '2008', title: 'Primary wing expanded', text: 'New classrooms, a library and a dedicated activity room for primary students.' },
    { year: '2012', title: 'Science labs opened', text: 'Fully equipped physics, chemistry and biology labs for hands-on learning.' },
    { year: '2016', title: 'Smart classrooms', text: 'Digital boards and interactive learning introduced across all classes.' },
    { year: '2020', title: 'Online learning', text: 'Classes continued without a break through our own online learning platform.' },
    { year: '2026', title: 'New sports complex', text: 'A large sports ground, indoor games hall and new transport fleet added.' }
  ],
  aboutAffiliations: [
    { icon: '🏛️', title: 'Board Affiliated', text: 'Affiliated to the national board of secondary education.' },
    { icon: '🏆', title: 'Best School Award', text: 'District best school award for academics and activities.' },
    { icon: '🔬', title: 'Science Partner', text: 'Partner school for state-level science and innovation programmes.' },
    { icon: '⚽', title: 'Sports Excellence', text: 'Recognised for excellence in inter-school sports competitions.' }
  ],

  // ---------- Programs page ----------
  programsInfo: {
    introTitle: 'Learning for every stage',
    introText: 'From the first day of play school to the final board exam, every stage has its own approach, its own teachers and its own goals.',
    approachTitle: 'Our Teaching Approach',
    approachSubtitle: 'How we turn lessons into real understanding.',
    admissionTitle: 'Admission Process',
    admissionSubtitle: 'Simple, transparent and parent-friendly. Here is how it works.',
    faqTitle: 'Admission FAQs'
  },
  programs: [
    {
      title: 'Pre-Primary', age: 'Ages 3 to 5 | Nursery, LKG, UKG',
      desc: 'Play-based learning in a warm, colourful environment where children build language, number sense and social skills through stories, songs and activities.',
      highlights: 'Play-based and activity-led learning\nPhonics, rhymes and storytelling\nArt, craft, music and movement\nSmall class size with caring teachers',
      subjects: 'English, Hindi, Numbers, EVS, Art, Music',
      image: U('photo-1587654780291-39c9404d746b')
    },
    {
      title: 'Primary School', age: 'Classes 1 to 5',
      desc: 'A strong foundation in languages, maths and science with projects, experiments and plenty of reading, so children learn to think and not just memorise.',
      highlights: 'Concept-based maths and science\nReading programme and library periods\nComputer basics from Class 1\nSports, yoga and co-curricular clubs',
      subjects: 'English, Hindi, Maths, EVS, Computers, Art, PE',
      image: U('photo-1427504494785-3a9ca7044f45')
    },
    {
      title: 'Middle School', age: 'Classes 6 to 8',
      desc: 'Students go deeper into every subject, start lab work and take on leadership roles through clubs, houses and student council.',
      highlights: 'Lab practicals and science projects\nOlympiad and competitive exam guidance\nThird language and coding\nHouse system and student leadership',
      subjects: 'English, Hindi, Sanskrit, Maths, Science, Social Science, Computers',
      image: U('photo-1509062522246-3755977927d7')
    },
    {
      title: 'Secondary & Senior Secondary', age: 'Classes 9 to 12',
      desc: 'Focused board preparation, subject streams and career guidance so that every student leaves school ready for college and life.',
      highlights: 'Science, Commerce and Humanities streams\nRegular tests and doubt-clearing sessions\nCareer counselling and college guidance\nBoard exam preparation with mock papers',
      subjects: 'Physics, Chemistry, Biology, Maths, Accounts, Economics, Business Studies, History',
      image: U('photo-1532094349884-543bc11b234d')
    }
  ],
  programsApproach: [
    { icon: '🧪', title: 'Learning by doing', text: 'Experiments, models and projects make every concept real and easy to remember.' },
    { icon: '👩‍🏫', title: 'Personal attention', text: 'Small classes so teachers know every child and their pace of learning.' },
    { icon: '📊', title: 'Regular feedback', text: 'Weekly tests, clear report cards and monthly parent-teacher meetings.' },
    { icon: '🎨', title: 'Beyond books', text: 'Art, music, sports and clubs are part of the timetable, not an afterthought.' }
  ],
  admissionSteps: [
    { title: 'Enquiry', text: 'Call us, visit the school office or send a message through the contact form.' },
    { title: 'Campus visit', text: 'Tour the school with your child and meet our teachers and principal.' },
    { title: 'Registration', text: 'Fill the registration form and submit the required documents.' },
    { title: 'Interaction', text: 'A friendly interaction with the child (and a simple test for Class 2 and above).' },
    { title: 'Admission', text: 'Receive the confirmation, pay the fees and collect the books and uniform list.' }
  ],
  programFaqs: [
    { q: 'What is the right age for Nursery admission?', a: 'Children who are 3 years old by 31 March of the admission year can join Nursery.' },
    { q: 'Is there an entrance test?', a: 'There is no test for Nursery to Class 1. For Class 2 and above there is a simple test in English, Maths and Hindi.' },
    { q: 'What documents are needed?', a: 'Birth certificate, address proof, parent ID proof, passport-size photos, and the previous report card and transfer certificate if applicable.' },
    { q: 'Is school transport available?', a: 'Yes. Our GPS-enabled buses cover most areas of the city with a trained driver and attendant on every bus.' },
    { q: 'Are scholarships available?', a: 'Yes, we offer merit and need-based scholarships. Ask the office for details at the time of admission.' }
  ],

  // ---------- Facilities page ----------
  facilitiesInfo: {
    introTitle: 'Everything a child needs to grow',
    introText: 'Modern, safe and well-maintained spaces for learning, playing, reading and exploring.',
    transportTitle: 'Safe School Transport',
    transportText: 'Our own fleet of buses covers all major areas of the city, so your child reaches school and home safely and on time.',
    transportImage: U('photo-1503676260728-1c00da094a0b'),
    transportPoints: 'GPS tracking on every bus\nTrained drivers and lady attendants\nCCTV cameras inside buses\nFirst-aid kit and fire extinguisher\nSMS alerts for parents',
    safetyTitle: 'Safety First, Always',
    safetySubtitle: 'Your child is safe with us, from the moment they leave home until they return.'
  },
  facilities: [
    { title: 'Smart Classrooms', desc: 'Bright, airy classrooms with digital boards and interactive learning tools.', highlights: 'Digital smart boards\nComfortable furniture\nAir-cooled rooms', image: U('photo-1588072432836-e10032774350') },
    { title: 'Science Labs', desc: 'Well equipped physics, chemistry and biology labs for safe, hands-on experiments.', highlights: 'Separate labs per subject\nSafety equipment\nTrained lab assistants', image: U('photo-1532094349884-543bc11b234d') },
    { title: 'Library', desc: 'Thousands of books, magazines and a quiet reading space for every age.', highlights: '10,000+ books\nReading corner for juniors\nDigital catalogue', image: U('photo-1481627834876-b7833e8f5570') },
    { title: 'Sports Ground', desc: 'A large playground for cricket, football, athletics and more.', highlights: 'Cricket and football\nAthletics track\nProfessional coaches', image: U('photo-1461896836934-ffe607ba8211') },
    { title: 'Computer Lab', desc: 'Modern computers with high-speed internet for coding and digital skills.', highlights: 'One computer per student\nCoding from Class 3\nSafe, filtered internet', image: U('photo-1509062522246-3755977927d7') },
    { title: 'Activity Rooms', desc: 'Dedicated spaces for art, music, dance and indoor games.', highlights: 'Music and dance room\nArt and craft studio\nIndoor games', image: U('photo-1546410531-bb4caa6b424d') }
  ],
  safetyFeatures: [
    { icon: '📹', title: 'CCTV Campus', text: 'Cameras cover every corridor, gate and play area, monitored throughout the day.' },
    { icon: '🪪', title: 'Verified Staff', text: 'Every staff member is police-verified and trained in child safety.' },
    { icon: '🩺', title: 'Medical Room', text: 'A first-aid room with a trained nurse and tie-ups with nearby hospitals.' },
    { icon: '🚪', title: 'Secure Entry', text: 'Visitor register, ID cards and guarded gates during school hours.' },
    { icon: '🧯', title: 'Fire Safety', text: 'Fire extinguishers, alarms and regular evacuation drills.' },
    { icon: '💧', title: 'Clean Water', text: 'RO drinking water on every floor and clean, hygienic washrooms.' }
  ],

  // ---------- Teachers page ----------
  teachersInfo: {
    introTitle: 'Teachers who care',
    introText: 'Our teachers are experienced, qualified and, most importantly, passionate about children. They know every student by name and guide them with patience and personal attention.',
    image: U('photo-1509062522246-3755977927d7'),
    devTitle: 'Always Learning',
    devText: 'Great teachers never stop learning. Every term our staff attend workshops and training so they can bring the best methods into the classroom.',
    devPoints: 'Monthly teacher training workshops\nChild psychology and safety training\nDigital teaching tools and smart boards\nSubject expert sessions and seminars'
  },
  teacherStats: [
    { value: '80+', label: 'Qualified teachers' },
    { value: '15+', label: 'Average years of experience' },
    { value: '1:20', label: 'Teacher to student ratio' },
    { value: '100%', label: 'Trained and verified' }
  ],
  teachers: [
    { name: 'Mrs. Anita Sharma', role: 'Principal', dept: 'Leadership', qualification: 'M.Sc., M.Ed., Ph.D.', experience: '25 years', bio: 'Leads the school with a focus on activity-based learning and strong values.', image: U('photo-1580489944761-15a19d654956', 500) },
    { name: 'Mr. Rahul Verma', role: 'Mathematics', dept: 'Science & Maths', qualification: 'M.Sc. Maths, B.Ed.', experience: '14 years', bio: 'Makes maths fun with puzzles, games and real-life problems.', image: U('photo-1507003211169-0a1dd7228f2d', 500) },
    { name: 'Ms. Neha Gupta', role: 'English', dept: 'Languages', qualification: 'M.A. English, B.Ed.', experience: '10 years', bio: 'Runs the school reading club and debate team.', image: U('photo-1438761681033-6461ffad8d80', 500) }
  ],

  // ---------- Gallery page ----------
  galleryInfo: {
    photosTitle: 'Photo Gallery',
    videosTitle: 'Video Gallery',
    videosSubtitle: 'Watch our students in action.'
  },
  gallery: [
    { image: U('photo-1503676260728-1c00da094a0b', 700), caption: 'Classroom', category: 'Campus' },
    { image: U('photo-1497633762265-9d179a990aa6', 700), caption: 'Reading time', category: 'Academics' },
    { image: U('photo-1427504494785-3a9ca7044f45', 700), caption: 'Annual function', category: 'Events' },
    { image: U('photo-1546410531-bb4caa6b424d', 700), caption: 'Learning', category: 'Academics' },
    { image: U('photo-1571260899304-425eee4c7efc', 700), caption: 'Sports day', category: 'Sports' },
    { image: U('photo-1509062522246-3755977927d7', 700), caption: 'Activities', category: 'Campus' },
    { image: U('photo-1461896836934-ffe607ba8211', 700), caption: 'On the field', category: 'Sports' },
    { image: U('photo-1532094349884-543bc11b234d', 700), caption: 'Science lab', category: 'Academics' },
    { image: U('photo-1481627834876-b7833e8f5570', 700), caption: 'Library', category: 'Campus' }
  ],
  galleryVideos: [],

  // ---------- News & Events ----------
  news: [
    { title: 'Students Win District Science Fair', date: '20 Sep 2026', category: 'Achievement', desc: 'Our students secured first place with their water purification project.', details: 'A team of four Class 8 students won first place at the District Science Fair with a low-cost water purification model made from local materials.\nThe judges praised the project for its simple design and real-world use. The team will now represent the district at the state level.', image: U('photo-1532094349884-543bc11b234d') },
    { title: 'New Smart Classrooms Inaugurated', date: '02 Sep 2026', category: 'Campus', desc: 'Ten new smart classrooms are now open for students.', details: 'Ten new smart classrooms with digital boards, better lighting and new furniture were inaugurated by our Director.\nAll classes from 1 to 12 now have access to interactive learning.', image: U('photo-1588072432836-e10032774350') },
    { title: 'Admissions Open for 2027', date: '01 Oct 2026', category: 'Admissions', desc: 'Admissions for all classes are now open. Visit the school office.', details: 'Registration for the 2027-28 session is now open for Nursery to Class 11.\nParents can collect the form from the school office or contact us through the website. Campus visits are welcome Monday to Saturday.', image: U('photo-1503676260728-1c00da094a0b') }
  ],
  events: [
    { title: 'Annual Day Celebration', date: '15 Dec 2026', time: '10:00 AM', venue: 'School Auditorium', category: 'Cultural', desc: 'Cultural programs and prize distribution.', details: 'Dance, drama, music and the annual prize distribution. All parents are warmly invited.', image: U('photo-1427504494785-3a9ca7044f45') },
    { title: 'Science Exhibition', date: '10 Nov 2026', time: '9:30 AM', venue: 'Science Block', category: 'Academic', desc: 'Students present their innovative projects.', details: 'Students from Classes 5 to 12 present working models and research projects. Open for parents from 11 AM.', image: U('photo-1532094349884-543bc11b234d') },
    { title: 'Sports Day', date: '20 Jan 2027', time: '8:30 AM', venue: 'Main Ground', category: 'Sports', desc: 'Races, team games and medals for all houses.', details: 'Track events, team games, march past and medal ceremony for all four houses.', image: U('photo-1571260899304-425eee4c7efc') }
  ],

  // ---------- Contact page ----------
  contactInfo: {
    title: 'We are here to help',
    text: 'Have a question about admissions, fees, transport or anything else? Reach out and our team will get back to you within one working day.',
    officeHours: 'Monday to Saturday, 8:00 AM to 3:00 PM',
    whatsapp: '', // add the real WhatsApp number from Admin -> Contact - Page Texts
    formTitle: 'Send us a message',
    formText: 'Fill in the form and we will call or email you back.',
    subjects: 'Admission enquiry\nFees and payments\nSchool transport\nCampus visit\nOther',
    faqTitle: 'Quick answers'
  },
  // add real department numbers from Admin -> Contact - Departments (left empty so no dummy numbers go live)
  contactDepartments: [],
  contactFaqs: [
    { q: 'When can I visit the school?', a: 'Monday to Saturday between 9:00 AM and 1:00 PM. Booking a slot in advance is recommended.' },
    { q: 'How soon will I get a reply?', a: 'We reply to every message within one working day, usually much sooner.' },
    { q: 'Can I pay fees online?', a: 'Yes. Contact the accounts office for online payment details.' }
  ]
};
