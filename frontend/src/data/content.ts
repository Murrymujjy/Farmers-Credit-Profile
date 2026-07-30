export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/farmer-profile", label: "Farmer Profile" },
  { to: "/lender-dashboard", label: "Lender Dashboard" },
  { to: "/chatbot", label: "AI Assistant" },
  { to: "/insights", label: "Insights" },
  { to: "/resources", label: "Resources" },
  { to: "/calculator", label: "Loan Calculator" },
  { to: "/about", label: "About" },
];

export const stats = [
  { value: "3", label: "ML models compared side-by-side" },
  { value: "6", label: "Farmer & community factors scored" },
  { value: "100%", label: "Free eligibility pre-checks" },
  { value: "24/7", label: "AI assistant availability" },
];

export const features = [
  {
    icon: "leaf",
    title: "Farmer Credit Profile",
    description:
      "Fill a short, friendly form and instantly see your estimated creditworthiness, plus concrete tips to improve it.",
    to: "/farmer-profile",
  },
  {
    icon: "chart",
    title: "Lender Dashboard",
    description:
      "Upload a CSV of applicants and score dozens of farmers at once, with summary charts and a downloadable report.",
    to: "/lender-dashboard",
  },
  {
    icon: "chat",
    title: "AI Assistant",
    description:
      "Ask plain-language questions like “Will a 45-year-old rural farmer with secondary education get a loan?”",
    to: "/chatbot",
  },
  {
    icon: "insights",
    title: "Insights & Analytics",
    description:
      "See which factors move the needle most, explore approval trends, and view the live Power BI dashboard.",
    to: "/insights",
  },
  {
    icon: "book",
    title: "Resource Hub",
    description:
      "Guides on cooperatives, savings groups, record keeping, and building a credit history from scratch.",
    to: "/resources",
  },
  {
    icon: "calculator",
    title: "Loan Calculator",
    description:
      "Estimate monthly repayments and total interest before you apply, for any principal, rate, and term.",
    to: "/calculator",
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Share your profile",
    description: "Answer a few questions about your age, community, education, and access to support.",
  },
  {
    step: "02",
    title: "Get an instant score",
    description: "Our ML models estimate your loan approval likelihood and a confidence score in seconds.",
  },
  {
    step: "03",
    title: "Act on your tips",
    description: "Follow tailored suggestions to strengthen your profile before you approach a lender.",
  },
  {
    step: "04",
    title: "Connect with lenders",
    description: "Lenders can batch-score cooperative members and prioritize outreach with confidence.",
  },
];

export const testimonials = [
  {
    quote:
      "I found out exactly what was holding my score back — joining our local cooperative made the difference within a season.",
    name: "Amina B.",
    role: "Smallholder farmer, Kaduna",
  },
  {
    quote:
      "We used the Lender Dashboard to screen 200 cooperative applications in an afternoon instead of two weeks.",
    name: "Tunde O.",
    role: "Microfinance loan officer",
  },
  {
    quote:
      "The chatbot is genuinely useful for quick field checks when we don't have a laptop handy.",
    name: "Grace N.",
    role: "Agricultural extension officer",
  },
];

export const resourceArticles = [
  {
    category: "Getting Started",
    title: "Building a Credit History with No Bank Account",
    summary:
      "Practical steps rural farmers can take to build a track record lenders trust — even without formal banking history.",
    readTime: "4 min read",
  },
  {
    category: "Cooperatives",
    title: "Why Joining a Cooperative Improves Your Score",
    summary:
      "Cooperative membership signals stability and shared accountability. Here's how to find or start one nearby.",
    readTime: "5 min read",
  },
  {
    category: "Record Keeping",
    title: "Simple Farm Record Keeping That Lenders Love",
    summary:
      "A lightweight system for tracking harvests, sales, and expenses using just a notebook or a basic phone.",
    readTime: "3 min read",
  },
  {
    category: "Digital Access",
    title: "Getting the Most from Mobile Money & Phone Access",
    summary:
      "Phone access is one of the strongest predictors in our model. Learn why, and how to make the most of it.",
    readTime: "3 min read",
  },
  {
    category: "Women in Agriculture",
    title: "Support Programs for Women Farmers",
    summary:
      "An overview of women-focused cooperatives and support access programs that strengthen credit profiles.",
    readTime: "4 min read",
  },
  {
    category: "Lenders",
    title: "A Lender's Guide to Responsible Batch Scoring",
    summary:
      "Best practices for using model outputs as one input among many when assessing farmer loan applications.",
    readTime: "6 min read",
  },
];

export const faqs = [
  {
    question: "Is this a loan application?",
    answer:
      "No. This platform provides an estimated creditworthiness score to help farmers and lenders make informed decisions. It does not issue loans or guarantee approval by any financial institution.",
  },
  {
    question: "What data do you use to generate a score?",
    answer:
      "The models consider six factors: age, years lived in the community, education level, phone access, urban/rural sector, and access to women's support programs. No sensitive financial data is required.",
  },
  {
    question: "Which machine learning models are available?",
    answer:
      "You can compare Logistic Regression and Decision Tree models (with Random Forest added as it becomes available). Each model may weigh factors slightly differently.",
  },
  {
    question: "Can lenders upload many applicants at once?",
    answer:
      "Yes. The Lender Dashboard accepts a CSV file with the required columns and returns predictions, confidence scores, and summary charts for the whole batch.",
  },
  {
    question: "Is my data stored?",
    answer:
      "Single predictions and chatbot queries are processed in memory to generate a response and are not persisted by this application.",
  },
  {
    question: "How accurate are the predictions?",
    answer:
      "The models are trained on historical survey data and provide a helpful estimate, not a guarantee. Always combine results with human judgment and additional due diligence.",
  },
];

export const team = [
  { name: "Mujeebat Muritala", role: "Machine Learning Engineer", link: "https://www.linkedin.com/in/mujeebat-muritala-134210175" },
  { name: "Lawal AbdSalam", role: "Data Analyst" },
  { name: "Aderoju AbdulSalam", role: "ML Engineer & Pipeline Expert" },
  { name: "Owodunni Aminat", role: "Data Engineer" },
];

export const educationTips = [
  "Stay longer in your community to build a stronger local track record.",
  "Complete at least a secondary education where possible.",
  "Maintain phone access so lenders and cooperatives can reach you.",
  "Join a cooperative or a women-focused support group if available.",
  "Keep simple, consistent records of your harvests and sales.",
];

export const powerBiUrl =
  "https://app.fabric.microsoft.com/view?r=eyJrIjoiNTlhYTAwMDgtZGVkOS00NTEzLWE0ZjktMzM4Y2Y5ZWE2MTg0IiwidCI6Ijg4ZTlhN2RjLTU2MzMtNGM2Ni1iNjZjLTkyZGY1Y2E3NDhmYyJ9";
