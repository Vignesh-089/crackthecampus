export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Courses", href: "#courses" },
  { label: "Companies", href: "#companies" },
  { label: "Testimonials", href: "#testimonials" },
];

export const features = [
  {
    id: 1,
    title: "AI Mock Interviews",
    description:
      "Practice with our AI interviewer simulating real company rounds. Get instant feedback on your responses, technical accuracy, and communication style.",
    gradient: "from-indigo-500 to-violet-500",
    iconBg: "bg-indigo-100 dark:bg-indigo-950",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    glowColor: "group-hover:shadow-indigo-500/25",
    icon: "brain",
  },
  {
    id: 2,
    title: "5M+ Practice Problems",
    description:
      "Curated problems from FAANG and top product companies. Organized by topic, difficulty, and company-specific patterns to maximize your prep.",
    gradient: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-100 dark:bg-violet-950",
    iconColor: "text-violet-600 dark:text-violet-400",
    glowColor: "group-hover:shadow-violet-500/25",
    icon: "code",
  },
  {
    id: 3,
    title: "Live 1:1 Mentorship",
    description:
      "Weekly sessions with senior engineers from Google, Microsoft, and Amazon. Personalized roadmaps tailored to your target company and role.",
    gradient: "from-blue-500 to-indigo-600",
    iconBg: "bg-blue-100 dark:bg-blue-950",
    iconColor: "text-blue-600 dark:text-blue-400",
    glowColor: "group-hover:shadow-blue-500/25",
    icon: "users",
  },
  {
    id: 4,
    title: "Real Company Questions",
    description:
      "Access company-specific question banks sourced from recent interviews at 250+ top hiring partners. Always fresh, always relevant.",
    gradient: "from-cyan-500 to-blue-600",
    iconBg: "bg-cyan-100 dark:bg-cyan-950",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    glowColor: "group-hover:shadow-cyan-500/25",
    icon: "building",
  },
  {
    id: 5,
    title: "Placement Guarantee",
    description:
      "Get placed or get a full refund. Our 95% placement track record is backed by a performance guarantee you can count on before you commit.",
    gradient: "from-emerald-500 to-teal-600",
    iconBg: "bg-emerald-100 dark:bg-emerald-950",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    glowColor: "group-hover:shadow-emerald-500/25",
    icon: "shield",
  },
  {
    id: 6,
    title: "Progress Analytics",
    description:
      "Deep dashboards tracking improvement across speed, accuracy, topics, and interview readiness. Know exactly where to focus your energy.",
    gradient: "from-orange-500 to-amber-500",
    iconBg: "bg-orange-100 dark:bg-orange-950",
    iconColor: "text-orange-600 dark:text-orange-400",
    glowColor: "group-hover:shadow-orange-500/25",
    icon: "chart",
  },
];

export const statistics = [
  { target: 150, suffix: "K+", label: "Students Enrolled" },
  { target: 250, suffix: "+", label: "Hiring Partners" },
  { target: 95, suffix: "%", label: "Placement Success" },
  { target: 5, suffix: "M+", label: "Practice Questions" },
];

export const companies = [
  { name: "Google", color: "#4285F4" },
  { name: "Microsoft", color: "#00a4ef" },
  { name: "Amazon", color: "#FF9900" },
  { name: "Infosys", color: "#007CC3" },
  { name: "TCS", color: "#0071BD" },
  { name: "Accenture", color: "#a100ff" },
  { name: "Adobe", color: "#FF0000" },
  { name: "Wipro", color: "#341F97" },
  { name: "Oracle", color: "#F80000" },
  { name: "IBM", color: "#054ADA" },
];

export const courses = [
  {
    id: 1,
    title: "DSA Mastery",
    description:
      "Complete Data Structures & Algorithms from arrays to dynamic programming. Built for FAANG-level interviews.",
    image:
      "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=480&h=280&fit=crop&auto=format",
    difficulty: "Intermediate",
    difficultyClass: "text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400",
    duration: "12 Weeks",
    price: "₹4,999",
    originalPrice: "₹9,999",
    tag: "Bestseller",
    tagClass: "bg-amber-500 text-white",
    students: "42.3K",
  },
  {
    id: 2,
    title: "Aptitude Bootcamp",
    description:
      "Master quantitative aptitude, logical reasoning, and verbal ability for top MNC placement tests.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=480&h=280&fit=crop&auto=format",
    difficulty: "Beginner",
    difficultyClass: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400",
    duration: "6 Weeks",
    price: "₹2,499",
    originalPrice: "₹4,999",
    tag: "Popular",
    tagClass: "bg-emerald-500 text-white",
    students: "58.1K",
  },
  {
    id: 3,
    title: "Frontend Interview Prep",
    description:
      "React deep-dives, JavaScript internals, CSS challenges, and system design — curated from real frontend interviews.",
    image:
      "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=480&h=280&fit=crop&auto=format",
    difficulty: "Advanced",
    difficultyClass: "text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400",
    duration: "8 Weeks",
    price: "₹5,999",
    originalPrice: "₹11,999",
    tag: "New",
    tagClass: "bg-violet-600 text-white",
    students: "18.7K",
  },
  {
    id: 4,
    title: "Backend Preparation",
    description:
      "Node.js, REST APIs, databases, microservices, and backend system design patterns from scratch to interview-ready.",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=480&h=280&fit=crop&auto=format",
    difficulty: "Advanced",
    difficultyClass: "text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400",
    duration: "10 Weeks",
    price: "₹5,499",
    originalPrice: "₹10,999",
    tag: "Hot",
    tagClass: "bg-rose-500 text-white",
    students: "24.5K",
  },
  {
    id: 5,
    title: "System Design",
    description:
      "Design Netflix, Uber, and Instagram at scale. Perfect for SDE-2 and senior engineer interviews at top companies.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=480&h=280&fit=crop&auto=format",
    difficulty: "Advanced",
    difficultyClass: "text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400",
    duration: "6 Weeks",
    price: "₹6,999",
    originalPrice: "₹13,999",
    tag: "Premium",
    tagClass: "bg-indigo-600 text-white",
    students: "31.2K",
  },
  {
    id: 6,
    title: "Mock Interviews",
    description:
      "Get matched with senior engineers for live 1:1 mock interviews with detailed written feedback and ratings.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=480&h=280&fit=crop&auto=format",
    difficulty: "All Levels",
    difficultyClass: "text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400",
    duration: "Flexible",
    price: "₹3,999",
    originalPrice: "₹7,999",
    tag: "1:1 Live",
    tagClass: "bg-blue-600 text-white",
    students: "11.8K",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Arjun Sharma",
    role: "SDE at Google",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&auto=format",
    review:
      "PlacementPro completely transformed my prep. The AI mock interviews felt incredibly realistic and the company-specific question bank was spot-on. Got my Google offer after 3 months of consistent practice here.",
    stars: 5,
    package: "₹42 LPA",
    accentGradient: "from-indigo-500 to-violet-600",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Frontend Engineer at Microsoft",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&auto=format",
    review:
      "The Frontend Interview Prep course is exceptional. Real projects, system design prep, and ex-FAANG mentors. I went from consistent rejections to landing Microsoft in just 6 weeks. Absolutely worth every rupee.",
    stars: 5,
    package: "₹38 LPA",
    accentGradient: "from-blue-500 to-cyan-600",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    role: "Backend Engineer at Amazon",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop&auto=format",
    review:
      "DSA Mastery plus the System Design track was a game changer. Structured roadmap, progress analytics, and live mentorship kept me disciplined. Cracked Amazon SDE-2 on my very first attempt.",
    stars: 5,
    package: "₹35 LPA",
    accentGradient: "from-amber-500 to-orange-600",
  },
];

export const footerLinks = {
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
    { label: "Partners", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "DSA Roadmap", href: "#" },
    { label: "Interview Tips", href: "#" },
    { label: "Success Stories", href: "#" },
    { label: "Free Resources", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "Community Forum", href: "#" },
    { label: "Contact Support", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
