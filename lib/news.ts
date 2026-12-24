export type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  source: string;
  url?: string;
  content: string;
  featured?: boolean;
};

export const categories = [
  "Artificial Intelligence",
  "Cybersecurity",
  "Software & Programming",
  "Smartphones & Gadgets",
  "Technology Innovations",
  "Cloud Computing",
  "Networking",
  "African Technology",
];

export const articles: Article[] = [
  {
    id: "ai-workplaces",
    title: "How artificial intelligence is changing the modern workplace",
    excerpt: "A practical look at how AI tools are changing everyday workflows, collaboration and the skills people need.",
    category: "Artificial Intelligence",
    author: "TechPulse Desk",
    date: "2026-12-22",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=85",
    source: "TechPulse",
    featured: true,
    content: "Artificial intelligence is becoming part of everyday work. Teams use AI tools to draft, summarize, organize information and explore ideas. The most useful approach is to treat AI as an assistant: check important outputs, protect confidential information and keep people responsible for final decisions. As adoption grows, digital literacy, critical thinking and communication remain valuable skills."
  },
  {
    id: "safer-online",
    title: "Simple habits that make your online accounts safer",
    excerpt: "Strong authentication, software updates and careful link-checking can reduce common account risks.",
    category: "Cybersecurity",
    author: "TechPulse Desk",
    date: "2026-12-20",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=85",
    source: "TechPulse",
    content: "Good online security is built from several small habits. Use unique passwords, turn on multi-factor authentication where available, install updates from trusted sources and pause before opening unexpected links or attachments. Never share one-time verification codes. If an account offers recovery options, keep them current and store backup codes securely."
  },
  {
    id: "africa-startups",
    title: "Why local technology ecosystems matter for African innovation",
    excerpt: "Local talent, infrastructure and investment help turn useful ideas into products that serve communities.",
    category: "African Technology",
    author: "TechPulse Desk",
    date: "2026-12-18",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85",
    source: "TechPulse",
    content: "Technology ecosystems grow when founders, educators, researchers, investors and public institutions work together. Local context matters: products designed around regional languages, payment habits, connectivity and business needs can solve problems that imported solutions may overlook. Sustainable growth also depends on skills development, reliable infrastructure and access to customers."
  },
  {
    id: "cloud-basics",
    title: "Cloud computing explained: what it means for everyday users",
    excerpt: "Understand online storage, hosted software and the trade-offs behind cloud services.",
    category: "Cloud Computing",
    author: "TechPulse Desk",
    date: "2026-12-16",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=85",
    source: "TechPulse",
    content: "Cloud computing means using computing resources delivered over a network instead of relying only on a device you own. Services can provide storage, software, databases and processing power. Benefits include access across devices and easier scaling. Users should still consider privacy, account security, service costs and how to export important data."
  },
  {
    id: "learn-code",
    title: "A beginner-friendly path into web development",
    excerpt: "Start with the web's building blocks, practise consistently and create small projects.",
    category: "Software & Programming",
    author: "TechPulse Desk",
    date: "2026-12-14",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=85",
    source: "TechPulse",
    content: "A practical web development path starts with HTML for structure, CSS for presentation and JavaScript for interaction. Build small projects such as a profile page, a to-do list and a searchable catalogue. Learn version control early, read documentation and practise debugging. A portfolio of finished projects can demonstrate what you know."
  },
  {
    id: "phone-buying",
    title: "What to compare before choosing your next smartphone",
    excerpt: "Look beyond headline specifications and consider support, battery, storage and repairability.",
    category: "Smartphones & Gadgets",
    author: "TechPulse Desk",
    date: "2026-12-12",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=85",
    source: "TechPulse",
    content: "When comparing phones, consider the software update period, battery performance, storage, camera needs, screen quality, repair options and warranty support. The best choice depends on how you use your device. Check independent reviews and local warranty terms before buying."
  }
];

export const rssFeeds = [
  { name: "The Verge", url: "https://www.theverge.com/rss/index.xml" },
  { name: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index" },
  { name: "MIT Technology Review", url: "https://www.technologyreview.com/feed/" }
];
