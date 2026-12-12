export const projects = [
  {
    id: 5, category: 'frontend',
    type: { en: 'PERSONAL BRAND', ar: 'موقع شخصي' },
    name: { en: 'Mahmoud Magdy', ar: 'محمود مجدي' },
    description: { en: 'A one-page profile for the founder of Falcons Organization, tracing his journey through milestones and a photo gallery.', ar: 'موقع يعرض رحلة مؤسس فالكونز وإنجازاته ومعرض صوره في صفحة واحدة.' },
    stack: ['Responsive design', 'Animation', 'Dark mode'],
    image: `${import.meta.env.BASE_URL}projects/mahmoud.jpg`,
    liveUrl: 'https://mahmoud-magdy.vercel.app/'
  },
  {
    id: 6, category: 'fullstack',
    type: { en: 'LEARNING PLATFORM', ar: 'منصة تعليمية' },
    name: { en: '3AQRAB Academy', ar: 'أكاديمية عقرب' },
    description: { en: 'Students can browse courses, watch lessons and join discussions. Instructors manage content and student access from a dashboard.', ar: 'يتصفح الطلاب الدورات ويتابعون الدروس والنقاشات، ويدير المدرسون المحتوى وصلاحيات الطلاب من لوحة التحكم.' },
    stack: ['JavaScript', 'Node.js', 'Supabase'],
    image: `${import.meta.env.BASE_URL}projects/academy.jpg`,
    liveUrl: 'https://3aqrab-organization.vercel.app/'
  },
  {
    id: 1,
    category: 'fullstack',
    type: { en: 'EDUCATIONAL PLATFORM', ar: 'منصة تعليمية' },
    name: { en: 'AlMobde3 Educational Platform', ar: 'منصة المبدع التعليمية' },
    description: {
      en: 'A complete educational platform that brings courses, video lessons, exams, student access, and content management together in one clear and responsive experience.',
      ar: 'منصة تعليمية متكاملة تجمع الدورات والمحاضرات المرئية والاختبارات وإدارة الطلاب والمحتوى ضمن تجربة واضحة ومتجاوبة.'
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Tailwind CSS'],
    image: `${import.meta.env.BASE_URL}projects/almobde3.jpg`,
    liveUrl: 'https://almobd3.com'
  },
  {
    id: 2,
    category: 'frontend',
    type: { en: 'PROFESSIONAL PORTFOLIO', ar: 'موقع شخصي احترافي' },
    name: { en: 'Ahmed Saleh Portfolio', ar: 'الموقع الشخصي للمهندس أحمد صالح' },
    description: {
      en: 'A focused personal website for a Mechanical Production Specialist, presenting his experience, technical abilities, and professional profile through a clean responsive layout.',
      ar: 'موقع شخصي لمتخصص في الإنتاج الميكانيكي، يعرض خبراته ومهاراته وملفه المهني من خلال واجهة نظيفة ومتجاوبة.'
    },
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    image: `${import.meta.env.BASE_URL}projects/ahmed-portfolio.jpg`,
    liveUrl: 'https://abo-adel0.github.io/Ahmed-Saleh-Portfolio/'
  },
  {
    id: 3,
    category: 'frontend',
    type: { en: 'PERSONAL PORTFOLIO', ar: 'بورتفوليو شخصي' },
    name: { en: 'Eng. Youssef Adel Portfolio', ar: 'بورتفوليو المهندس يوسف عادل' },
    description: {
      en: 'A personal portfolio created to present my work, technical skills, and development journey in a direct, modern, and responsive format.',
      ar: 'بورتفوليو شخصي لعرض أعمالي ومهاراتي التقنية ورحلتي في التطوير بأسلوب حديث ومباشر ومتجاوب.'
    },
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    image: `${import.meta.env.BASE_URL}projects/youssef-portfolio.jpg`,
    liveUrl: 'https://abo-adel0.github.io/Eng-Youssef-Adel/'
  }
];
