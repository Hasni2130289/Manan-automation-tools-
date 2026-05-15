export interface Service {
  id: string;
  name: string;
  price: string;
  description: string;
  category: string;
  features?: string[];
}

export const services: Service[] = [
  {
    id: "yt-copyright-watchtime",
    name: "YouTube Copyright Watchtime (4k Hours)",
    price: "3000",
    category: "Social Media",
    description: "Complete 4000 hours watchtime for your channel. Special discount: 4k hours for you only 3000 PKR."
  },
  {
    id: "ig-followers-1k",
    name: "1k Instagram Followers",
    price: "450",
    category: "Social Media",
    description: "Guaranteed 1000 Instagram followers to boost your profile presence."
  },
  {
    id: "tt-likes-1k",
    name: "1k TikTok Likes",
    price: "100",
    category: "Social Media",
    description: "1000 TikTok likes for your videos. Instant and high quality."
  },
  {
    id: "fb-followers-1k",
    name: "1k Facebook Followers (Page/Profile)",
    price: "150",
    category: "Social Media",
    description: "Boost your Facebook page or profile with 1000 followers."
  },
  {
    id: "fb-likes-followers-1k",
    name: "1k FB Page Likes + Followers",
    price: "200",
    category: "Social Media",
    description: "Dual boost: 1000 likes and 1000 followers for your Facebook page."
  },
  {
    id: "yt-usa-copyright-course",
    name: "YouTube USA Copyright Paid Course",
    price: "5000",
    category: "Courses",
    description: "Complete Batch 01 Training by Manan Automation. Master YouTube automation and global copyright methods for stable income.",
    features: [
      "New Channel Setup & Niche Selection",
      "Professional SEO & Branding Design",
      "Viral Shorts Hook & Timing Formula",
      "1K+ Subscribers in 10-15 Days",
      "Watch Time & Engagement hacks",
      "India & USA Copyright Methods (Live Demo)",
      "$1000 - $2000 Monthly Earning System",
      "Bonus: Monetized Shorts Earning Boost"
    ]
  },
  {
    id: "capcut-pro-35",
    name: "CapCut Pro 35 Days",
    price: "450",
    category: "Editing",
    description: "Premium CapCut Pro service available with fast delivery and secure access."
  },
  {
    id: "canva-invite",
    name: "Canva Invite Yearly",
    price: "250",
    category: "Design",
    description: "Full Canva Pro access through invite. Best quality service for designing."
  },
  {
    id: "chatgpt-plus",
    name: "ChatGPT Plus",
    price: "2000",
    category: "AI",
    description: "Unlock GPT-4, DALL-E, and more with original premium access."
  },
  {
    id: "grok-ai",
    name: "Grok AI Super",
    price: "2250",
    category: "AI",
    description: "X (Twitter) premium analytics and AI features."
  },
  {
    id: "capcut-pro-6m",
    name: "CapCut Pro 6 Months",
    price: "3000",
    category: "Editing",
    description: "Half-yearly subscription for professional video editing."
  },
  {
    id: "capcut-pro-1y",
    name: "CapCut Pro 1 Year",
    price: "6000",
    category: "Editing",
    description: "Annual subscription for maximum value and uninterrupted creativity."
  },
  {
    id: "surfshark-user",
    name: "SurfShark VPN User",
    price: "550",
    category: "VPN",
    description: "Fast and secure VPN access for private browsing."
  },
  {
    id: "surfshark-private",
    name: "SurfShark VPN Private",
    price: "1750",
    category: "VPN",
    description: "Exclusive private account for maximum security and performance."
  },
  {
    id: "nord-user",
    name: "Nord VPN User",
    price: "750",
    category: "VPN",
    description: "Secure and encrypted tunnel for online traffic."
  },
  {
    id: "nord-private",
    name: "Nord VPN Private",
    price: "2250",
    category: "VPN",
    description: "Dedicated private NordVPN account."
  },
  {
    id: "youtube-premium",
    name: "YouTube Premium",
    price: "350",
    category: "Streaming",
    description: "Ad-free videos, background play, and offline downloads."
  },
  {
    id: "netflix-screen",
    name: "Netflix Screen",
    price: "550",
    category: "Streaming",
    description: "Shared screen access for your favorite movies and shows."
  },
  {
    id: "prime-screen",
    name: "Prime Screen",
    price: "350",
    category: "Streaming",
    description: "Amazon Prime Video access for high-quality streaming."
  },
  {
    id: "heygen-creator",
    name: "Heygen Creator Plan",
    price: "6000",
    category: "AI",
    description: "Create AI avatars and professional videos instantly."
  },
  {
    id: "eleven-labs",
    name: "Eleven Labs Creator",
    price: "2500",
    category: "AI",
    description: "The most realistic AI voice generator for creators."
  }
];
