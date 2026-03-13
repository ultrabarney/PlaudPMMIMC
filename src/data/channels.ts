import type { Channel } from '../types';

// Based on the P0-P3 channel matrix from Product Ops
export const CHANNELS: Channel[] = [
  // PMM Channels (owned by JJ Kwan)
  {
    id: 'videos',
    name: 'Videos',
    group: 'PMM',
    groupLabel: 'PMM',
    owner: 'JJ Kwan',
    enabledForPriorities: ['P0', 'P1', 'P2', 'P3'],
    note: 'SLA: 20 business days',
  },
  {
    id: 'release-notes',
    name: 'Release Notes',
    group: 'PMM',
    groupLabel: 'PMM',
    owner: 'JJ Kwan',
    enabledForPriorities: ['P0', 'P1', 'P2', 'P3'],
  },
  {
    id: 'app-store-changelog',
    name: 'App Store Changelog',
    group: 'PMM',
    groupLabel: 'PMM',
    owner: 'JJ Kwan',
    enabledForPriorities: ['P0', 'P1', 'P2', 'P3'],
  },
  {
    id: 'landing-page',
    name: 'Dedicated Landing Page',
    group: 'PMM',
    groupLabel: 'PMM',
    owner: 'JJ Kwan',
    enabledForPriorities: ['P0', 'P1'],
  },
  {
    id: 'newsletter',
    name: 'Newsletter',
    group: 'PMM',
    groupLabel: 'PMM',
    owner: 'JJ Kwan',
    enabledForPriorities: ['P0', 'P1'],
    note: 'Last Friday of every month',
  },
  {
    id: 'blog',
    name: 'Blog',
    group: 'PMM',
    groupLabel: 'PMM',
    owner: 'JJ Kwan',
    enabledForPriorities: ['P0', 'P1'],
  },
  {
    id: 'dedicated-edm',
    name: 'Dedicated EDM',
    group: 'PMM',
    groupLabel: 'PMM',
    owner: 'JJ Kwan',
    enabledForPriorities: ['P0'],
    note: 'P0 only',
  },

  // User Comms (owned by Steven Ang)
  {
    id: 'email',
    name: 'Emails',
    group: 'UserComms',
    groupLabel: 'User Comms',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1', 'P2'],
    note: 'P3 only for security/billing/legal',
  },
  {
    id: 'push',
    name: 'Push (App & Web)',
    group: 'UserComms',
    groupLabel: 'User Comms',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1', 'P2'],
    note: 'P3 only for security/billing/legal',
  },
  {
    id: 'popups',
    name: 'Pop-ups (In-app & In-web)',
    group: 'UserComms',
    groupLabel: 'User Comms',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1', 'P2'],
    note: 'P3 only for security/billing/legal',
  },
  {
    id: 'splash',
    name: 'Splash Page',
    group: 'UserComms',
    groupLabel: 'User Comms',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1'],
    note: 'P2 & P3 not applicable',
  },

  // Community Ops (owned by Steven Ang)
  {
    id: 'reddit',
    name: 'Reddit',
    group: 'CommunityOps',
    groupLabel: 'Community Ops',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1', 'P2'],
    note: 'P3: respond to confusion/misinformation only',
  },
  {
    id: 'discord',
    name: 'Discord',
    group: 'CommunityOps',
    groupLabel: 'Community Ops',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1', 'P2'],
    note: 'P3: respond to confusion/misinformation only',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    group: 'CommunityOps',
    groupLabel: 'Community Ops',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1', 'P2'],
    note: 'P3: respond to confusion/misinformation only',
  },
  {
    id: 'non-official',
    name: 'Non-Official Channels',
    group: 'CommunityOps',
    groupLabel: 'Community Ops',
    owner: 'Steven Ang',
    enabledForPriorities: ['P0', 'P1', 'P2', 'P3'],
    note: 'Always active for all priorities',
  },

  // Ads
  {
    id: 'paid-search',
    name: 'Paid Search (SEM)',
    group: 'Ads',
    groupLabel: 'Ads',
    enabledForPriorities: ['P0', 'P1'],
  },
  {
    id: 'paid-social',
    name: 'Paid Social',
    group: 'Ads',
    groupLabel: 'Ads',
    enabledForPriorities: ['P0', 'P1'],
  },
  {
    id: 'display',
    name: 'Display / Retargeting',
    group: 'Ads',
    groupLabel: 'Ads',
    enabledForPriorities: ['P0'],
  },

  // Social Media
  {
    id: 'instagram',
    name: 'Instagram',
    group: 'Social',
    groupLabel: 'Social Media',
    enabledForPriorities: ['P0', 'P1', 'P2'],
  },
  {
    id: 'twitter-x',
    name: 'X (Twitter)',
    group: 'Social',
    groupLabel: 'Social Media',
    enabledForPriorities: ['P0', 'P1', 'P2'],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    group: 'Social',
    groupLabel: 'Social Media',
    enabledForPriorities: ['P0', 'P1'],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    group: 'Social',
    groupLabel: 'Social Media',
    enabledForPriorities: ['P0', 'P1', 'P2'],
  },
];

export const CHANNEL_GROUPS = [
  { id: 'PMM', label: 'PMM', color: 'bg-purple-100 text-purple-800' },
  { id: 'UserComms', label: 'User Comms', color: 'bg-blue-100 text-blue-800' },
  { id: 'CommunityOps', label: 'Community Ops', color: 'bg-green-100 text-green-800' },
  { id: 'Ads', label: 'Ads', color: 'bg-orange-100 text-orange-800' },
  { id: 'Social', label: 'Social Media', color: 'bg-pink-100 text-pink-800' },
] as const;

export const GROUP_COLORS: Record<string, string> = {
  PMM: 'bg-purple-100 text-purple-800 border-purple-200',
  UserComms: 'bg-blue-100 text-blue-800 border-blue-200',
  CommunityOps: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Ads: 'bg-orange-100 text-orange-800 border-orange-200',
  Social: 'bg-pink-100 text-pink-800 border-pink-200',
};

export const GROUP_HEADER_COLORS: Record<string, string> = {
  PMM: 'bg-purple-600',
  UserComms: 'bg-blue-600',
  CommunityOps: 'bg-emerald-600',
  Ads: 'bg-orange-500',
  Social: 'bg-pink-500',
};
