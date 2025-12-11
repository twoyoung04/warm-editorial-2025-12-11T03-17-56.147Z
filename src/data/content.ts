import { Instagram, Youtube, Globe, Music } from 'lucide-react';
import liziqiData from './liziqi.json';

// Helper to process images (add placeholders if needed)
const getImageUrl = (url: string, text: string = "Image") => {
  if (!url || url.startsWith('approx:')) {
    // Helper to escape XML special characters
    const escapeXml = (unsafe: string) => {
      return unsafe.replace(/[<>&'"]/g, (c) => {
        switch (c) {
          case '<': return '&lt;';
          case '>': return '&gt;';
          case '&': return '&amp;';
          case '\'': return '&apos;';
          case '"': return '&quot;';
          default: return c;
        }
      });
    };

    // Use a reliable SVG data URI placeholder
    const svg = `
      <svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#e5e7eb"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="40" fill="#374151" text-anchor="middle" dy=".3em">${escapeXml(text)}</text>
      </svg>
    `;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  }
  return url;
};

// Helper to map social icons
const getSocialIcon = (platform: string) => {
  switch (platform.toLowerCase()) {
    case 'youtube': return Youtube;
    case 'douyin': return Music; // Using Music icon for Douyin/TikTok
    case 'instagram': return Instagram;
    case 'twitter': return Globe; // Using Globe for generic/Twitter
    default: return Globe;
  }
};

export const personalData = {
  name: liziqiData.channel.name,
  role: "Cultural Creator & Craftsperson", // Adapted from positioning
  tagline: liziqiData.channel.headline || "Celebrating traditional Chinese culture and rural life.",
  email: "contact@liziqi.com", // Placeholder as it's not in JSON
  location: liziqiData.channel.visual_style_summary.typical_scenes[0] || "Sichuan, China",
  avatar: getImageUrl("https://yt3.googleusercontent.com/ytc/AIdro_lxI_d6tU7J5G5i6l5J7k5H7n5G5i6l5J7k5H7n=s176-c-k-c0x00ffffff-no-rj", "Avatar"),
  heroImage: getImageUrl("https://img.youtube.com/vi/8Cg3p9K0il4/maxresdefault.jpg", "Liziqi Image"),
  
  socials: [
    {
      name: "YouTube",
      icon: Youtube,
      url: liziqiData.channel.channel_url,
      label: liziqiData.channel.handle,
      color: "hover:text-red-600"
    },
    ...liziqiData.channel.social_links.map(link => ({
      name: link.platform,
      icon: getSocialIcon(link.platform),
      url: link.url,
      label: link.platform,
      color: "hover:text-black"
    }))
  ],

  about: {
    title: "About Liziqi",
    description: liziqiData.channel.positioning_summary,
    stats: [
      { label: "Subscribers", value: liziqiData.channel.approx_subscribers },
      { label: "Videos", value: liziqiData.channel.approx_video_count },
      { label: "Languages", value: "2" } // Mandarin & English
    ]
  },

  // Mapping sample videos to Feed
  feed: liziqiData.sample_videos.slice(0, 4).map((video, index) => ({
    id: index + 1,
    image: getImageUrl(video.thumbnails.maxres),
    title: video.title.split('丨')[0], // Clean up title
    platform: "YouTube"
  })),

  // Mapping playlists/series to Products (Recommendations)
  products: [
    {
      id: 1,
      title: "Seasonal Diet",
      category: "Series",
      price: "Watch",
      image: "https://img.youtube.com/vi/rJSZfrJFluw/maxresdefault.jpg",
      link: "https://www.youtube.com/playlist?list=PLF-q-IGQQb1vmxHyoW925YeVrnKR8wOnU"
    },
    {
      id: 2,
      title: "Liziqi: Top Videos",
      category: "Series",
      price: "Watch",
      image: "https://img.youtube.com/vi/0gNY0KZ2nyY/maxresdefault.jpg",
      link: "https://www.youtube.com/playlist?list=PLF-q-IGQQb1s75tOIMBKaXFH6JEweFmsU"
    },
    {
      id: 3,
      title: "Winter Collection",
      category: "Series",
      price: "Watch",
      image: "https://img.youtube.com/vi/IrXjnw8BpM0/maxresdefault.jpg",
      link: "https://www.youtube.com/playlist?list=PLF-q-IGQQb1srtq78-PURBflRciBrf75x"
    }
  ],

  contact: {
    text: "Sharing the beauty of Chinese tradition with the world."
  }
};
