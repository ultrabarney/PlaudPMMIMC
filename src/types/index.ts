export type Priority = 'P0' | 'P1' | 'P2' | 'P3';

export type ChannelGroup = 'PMM' | 'UserComms' | 'CommunityOps' | 'Ads' | 'Social';

export type ContentStatus = 'draft' | 'scheduled' | 'live' | 'completed' | 'paused';

export interface Channel {
  id: string;
  name: string;
  group: ChannelGroup;
  groupLabel: string;
  owner?: string;
  enabledForPriorities: Priority[];
  note?: string; // e.g. "P3 only for security/billing"
}

export interface ContentPiece {
  id: string;
  title: string;
  productRelease: string;
  priority: Priority;
  status: ContentStatus;
  channels: string[]; // channel ids
  publishDate?: string;
  createdAt: string;
  metrics: Record<string, ChannelMetrics>; // keyed by channel id
}

export interface ChannelMetrics {
  impressions?: number;
  clicks?: number;
  ctr?: number;       // click-through rate %
  engagement?: number; // likes, reactions, comments
  conversions?: number;
  reach?: number;
  opens?: number;    // for EDM/email
  openRate?: number; // %
}

export interface ProductRelease {
  id: string;
  name: string;
  priority: Priority;
  productArchetype: string;
  prepETA: string;
  launchDate?: string;
  description: string;
}
