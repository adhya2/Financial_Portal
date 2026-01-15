import { Service, Testimonial, SuccessStory } from './types';
// import { Briefcase, Shield, LineChart, GraduationCap, TrendingUp, PieChart } from 'lucide-react';

export const services: Service[] = [
  {
    id: 'insurance',
    title: 'Insurance Services',
    description: 'Comprehensive insurance solutions tailored to protect your future.',
    icon: 'Shield',
    features: ['Life Insurance', 'Health Insurance', 'Vehicle Insurance', 'Investment-Linked Plans']
  },
  {
    id: 'mutual-funds',
    title: 'Mutual Funds',
    description: 'Strategic investment solutions for long-term wealth creation.',
    icon: 'LineChart',
    features: ['SIP Plans', 'Equity Funds', 'Debt Funds', 'Hybrid Funds']
  },
  {
    id: 'wealth-management',
    title: 'Wealth Management',
    description: 'Personalized strategies for optimal financial growth.',
    icon: 'Briefcase',
    features: ['Financial Planning', 'Asset Allocation', 'Risk Management', 'Estate Planning']
  },
  {
    id: 'financial-education',
    title: 'Financial Education',
    description: 'Empowering clients with financial knowledge and insights.',
    icon: 'GraduationCap',
    features: ['Webinars', 'Workshops', 'Online Courses', 'Personal Coaching']
  },
  {
    id: 'stock-advisory',
    title: 'Stock Market Advisory',
    description: 'Expert guidance for stock market investments.',
    icon: 'TrendingUp',
    features: ['Portfolio Analysis', 'Stock Recommendations', 'Market Research', 'Risk Assessment']
  },
  {
    id: 'portfolio-management',
    title: 'Portfolio Management',
    description: 'Professional management of your investment portfolio.',
    icon: 'PieChart',
    features: ['Portfolio Optimization', 'Regular Monitoring', 'Performance Reports', 'Rebalancing']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Dr Swati Agarwal',
    role: 'Diversification That Feels Safe and Smart',
    content: 'I used to keep everything in savings accounts and FDs. With their help, I now invest in gold ETFs, REITs, and debt funds—without feeling overwhelmed. My portfolio is now stable, diversified, and I finally feel like a smart investor, not just a saver.',
    image: '/swati.jpg',
    rating: 0
  },
  {
    id: '2',
    name: 'Tarun Mohnot',
    role: 'Smart Insurance That Builds Wealth',
    content: 'I always thought insurance was just an expense. But they introduced me to a market-linked ULIP that gave me life cover and solid returns—over 14% in 3 years! It’s reassuring to know my money is growing while my family is protected.',
    image: '/tarun.jpg',
    rating: 0
  },
  {
    id: '3',
    name: 'ritik jain',
    role: 'IPO Picks That Actually Deliver',
    content: "I followed their IPO recommendations in 2023 and 2024. Two of those are already up over 40%! As someone new to the stock market, their step-by-step guidance made it all feel simple and safe. I wish I had started earlier.",
    image: '/aman_rathi.jpg',
    rating: 0
  },
  {
    id: '4',
    name: 'Ankur Gupta',
    role: 'Peace of Mind with Insurance',
    content: 'I used to buy insurance randomly from agents without knowing what I really needed. They helped me choose the right term plan and a comprehensive health policy, eliminating overlaps and cutting unnecessary costs. Now I have better coverage and real peace of mind about emergencies and the future.',
    image: '/ankur.jpg',
    rating: 0
  },
  {
    id: '5',
    name: 'Divynash Jaitlia ',
    role: 'End-to-End Financial Confidence', 
    content: 'From tax-saving mutual funds and SIPs to the right insurance mix and IPO alerts—they’ve handled every aspect of my finances with clarity and care. I finally feel confident about my financial future and no longer stressed about money decisions',
    image: '/devansh.jpg',
    rating: 0
  }
 
];

export const successStories: SuccessStory[] = [
  {
    id: '1',
    title: 'Property Investment Goal Achieved',
    description: 'Managed a diversified stock and mutual fund portfolio for a client , aligning with their 3-year goal of purchasing a property. Focused on strategic asset allocation and active risk management.',
    results: [
      { label: 'Portfolio Growth', value: '46% / 3 yrs' },
      { label: 'Risk Reduction', value: '28%' },
      { label: 'Annual Returns', value: '~13.2%' }
    ],
    image: 'https://images.unsplash.com/photo-1626178793926-22b28830aa30?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: '2',
    title: 'Future-Proofing Finances with the Right Insurance Strategy',
    description: 'Helped a young professional structure a comprehensive insurance portfolio—including term life, health, and critical illness coverage—to safeguard long-term financial goals and reduce risk exposure.',
    results: [
      { label: 'Health Insurance', value: '₹10lakhs floater plan' },
      { label: 'Risk Coverage Increased', value: '+320% 1year' },
      { label: 'Term Insurance', value: ' ₹1cr (₹850/Mth)' },
      { label: 'Critical Illness Cover', value: '12 months' }
    ],
    image: 'https://plus.unsplash.com/premium_photo-1661783366643-daf582e67995?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }
];
