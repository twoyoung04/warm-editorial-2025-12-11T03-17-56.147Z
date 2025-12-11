export interface LiziqiChannelData {
  source: string
  dataset_type: string
  last_updated: string
  channel: ChannelInfo
  playlists: Playlist[]
  sample_videos: Video[]
  shorts: ShortsCollection
  classification_legend: any
  additional_notes: any
}

export interface ChannelInfo {
  channel_url: string
  name: string
  handle: string
  approx_subscribers: string
  approx_video_count: string
  languages: string[]
  headline: string
  positioning_summary: string
  target_audience_summary: string[]
  social_links: SocialLink[]
  visual_style_summary: VisualStyleSummary
  channel_images: ChannelImages
}

export interface SocialLink {
  platform: string
  url: string
}

export interface VisualStyleSummary {
  overall_mood: string
  typography_on_thumbnails: string
  typical_scenes: string[]
}

export interface ChannelImages {
  avatar: ImageInfo
  banner: ImageInfo
}

export interface ImageInfo {
  url: string
  type?: string
  approx_description: string
  notes?: string
  suggested_recreation?: string
}

export interface Playlist {
  title: string
  url: string
  theme: string
  typical_visuals: string
}

export interface Video {
  title: string
  url: string
  video_id: string
  category: string
  high_level_summary: string
  thumbnails: {
    maxres: string
    hq: string
  }
  thumbnail_approx_description: string
  views: string
  published: string
}

export interface ShortsCollection {
  note: string
  items: any[]
}

