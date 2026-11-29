// Edit this file to update the whole site. Empty string = placeholder (button shows "not added yet").
export const profile = {
  name: 'Rentapalli Samuel',
  role: 'B.Tech CSE Student • Developer • Data & AI Enthusiast',
  intro: 'Passionate about building practical technology solutions using software development, data analytics, machine learning, and modern web technologies.',
  available: 'Available for Internships & Opportunities',
  about: 'I am a Computer Science Engineering student at ALIET, Vijayawada, interested in software development, data analytics and machine learning. I like turning datasets and ideas into real-world applications that people can actually use.',
  email: 'rentapallisamuel2@gmail.com', // PLACEHOLDER
  github: 'https://github.com/samuel9-1',   // e.g. https://github.com/<username>
  linkedin: 'https://www.linkedin.com/in/rentapalli-samuel/?isSelfProfile=true', // e.g. https://www.linkedin.com/in/<username>
  resume: '/resume.pdf',
  tagline: 'Building, learning and creating with technology.',
}
export const stats = [
  { label: 'Current Education', value: 'B.Tech CSE' },
  { label: 'Academic Performance', count: 8, suffix: '+ CGPA' },
  { label: 'Practical Experience', value: 'Projects' },
  { label: 'Industry Exposure', value: 'Internship' },
]
export const skills = {
  Programming: ['Python', 'Java', 'C', 'JavaScript'],
  'Web Development': ['HTML', 'CSS', 'Flask'],
  'Data & AI': ['Machine Learning', 'Data Analytics', 'Data Visualization', 'Generative AI'],
  Tools: ['VS Code', 'Google Colab', 'Figma', 'Power BI', 'Git/GitHub'],
}
export const projects = [
  { title: 'Eco Product Recommendation System', hue: 150, glyph: 'leaf',
    desc: 'An AI/ML-based recommendation system that recommends environmentally friendly products based on user preferences and product characteristics.',
    tech: ['Python', 'Machine Learning', 'Flask', 'Pandas', 'Scikit-learn'], github: 'https://github.com/samuel9-1/eco_product_recommendation_system.git', demo: 'https://eco-product-recommendation-system.vercel.app/' },
  { title: 'Public Transport Demand Forecasting', hue: 220, glyph: 'chart',
    desc: 'A machine-learning system that predicts public transportation demand using historical data and regression techniques.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'Data Visualization'], github: 'https://github.com/samuel9-1/PublicTransportAI.git', demo: 'https://publictransportai.streamlit.app/' },
  { title: 'Smart Campus Web Portal', hue: 270, glyph: 'grid',
    desc: 'A responsive campus management platform designed to provide role-based access and centralized academic/campus services.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Flask'], github: '', demo: '' },
]
export const experience = [{
  title: 'Data Analytics Intern', org: 'Data Valley', period: 'May 2026 – June 2026',
  points: ['Data analysis and preprocessing of practical datasets', 'Built visualizations to communicate findings', 'Extracted insights by following real analytics workflows'],
}]
export const education = [{
  title: 'B.Tech – Computer Science Engineering', org: 'Andhra Loyola Institute of Engineering and Technology (ALIET), Vijayawada',
  period: 'Affiliated with JNTUK', // add years here
  points: ['Machine Learning', 'Data Mining', 'DBMS', 'Operating Systems', 'Software Engineering', 'Cloud Computing', 'Cryptography & Network Security', 'Compiler Design'],
}]
// Fill in verified details only. Empty fields render as "Add details".
export const certifications = [
  { title: 'NPTEL – Human Computer Interaction', org: 'NPTEL', year: '', url: '' },
  { title: 'Technical certification (add title)', org: '', year: '', url: '' },
  { title: 'Hackathon participation (add event)', org: '', year: '', url: '' },
  { title: 'Google / Gemini event (add event)', org: '', year: '', url: '' },
  { title: 'Technical workshop (add title)', org: '', year: '', url: '' },
]
export const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Contact']
