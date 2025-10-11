// Global types for the application

// Basic entity types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  pro?: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  image: string;
  difficulty: string;
  category: string;
  locations: number;
  participants: number;
  completion: number;
  status: string;
  access: string;
}

export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  image: string;
  pro: boolean;
}

// Navigation types
export interface NavItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  path: string;
  active?: boolean;
}

// Component prop types
export interface SidebarProps {
  menu: boolean;
  setMenu: (show: boolean) => void;
  showProfileMenu: boolean;
  setShowProfileMenu: (show: boolean) => void;
  onSmToggle: () => void;
  sm?: boolean;
  isFeedPage?: boolean;
}

export interface MenuProps {
  className?: string;
}

export interface NotificationsProps {
  className?: string;
}

export interface ProfileMenuProps {
  className?: string;
}

export interface FilterPreferencesProps {
  className?: string;
}

export interface CardChallengeProps {
  setModal?: (modal: string | null) => void;
}

export interface CompletedChallengesProps {
  className?: string;
}

export interface ListProps {
  className?: string;
}

export interface HeroProps {
  className?: string;
}

export interface WorkProps {
  className?: string;
}

export interface ChallangesProps {
  className?: string;
}

export interface FeaturesProps {
  className?: string;
}

export interface ReviewsProps {
  className?: string;
}

export interface JoinProps {
  className?: string;
}

// Page prop types
export interface DashboardPageProps {
  className?: string;
}

export interface FeedPageProps {
  className?: string;
}

export interface ChallengeDetailPageProps {
  className?: string;
}

export interface ExploreChallengesPageProps {
  className?: string;
}

export interface ProfilePageProps {
  className?: string;
}

export interface UserProfilePageProps {
  className?: string;
}

export interface StatsPageProps {
  className?: string;
}

export interface SettingsPageProps {
  className?: string;
}

export interface DiscoverPageProps {
  className?: string;
}

// Admin types
export interface AdminProps {
  className?: string;
}

export interface AdminInfoItem {
  id: string;
  title: string;
  number: string;
  status?: string;
  info?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  text: string;
  date: string;
  status: string;
}

export interface StatsItem {
  id: string;
  title: string;
  value: string;
  change: string;
  status: string;
}

// App types
export interface AppInnerProps {
  className?: string;
}

export interface CheckinProps {
  className?: string;
}

// Data types for components
export interface AchieveItemData {
  id: string;
  status: string;
  image: string;
  title: string;
  text: string;
  xp: string | number;
  date: string;
  progress?: number;
}

export interface LeaderboardItemData {
  id: string;
  avatar: string;
  name: string;
  xp: string | number;
  text: string;
}

export interface DiscoverItemData {
  id: string;
  name: string;
  location: string;
  pro: boolean;
  avatar: string;
  distance: string;
  challenges: number;
  places: number;
  xp: number;
  tag: string;
  list: { id: string; image: string }[];
  image?: string;
  title?: string;
  rating?: string;
  reviews?: string;
}

export interface TableRowData {
  id: string;
  title: string;
  text: string | React.ReactNode;
  category: string;
  locations: string;
  participants: string;
  completion: string;
  status: string;
  access: string;
}

export interface UserTableRowData {
  id: string;
  abbreviation: string;
  name: string;
  userId: string;
  checkIns: string;
  email: string;
  plan: string;
  location: string;
  activity?: string;
  status: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  text: string;
  date: string;
  time?: string;
  status?: string;
}

export interface StatsStateData {
  id: string;
  name: string;
  cities: string;
  visits: number;
  distance: number;
}

export interface StatsTransportData {
  id: string;
  name: string;
  distance: string;
  trips: number;
  percentage: number;
}

export interface DashboardItem {
  id: string;
  title?: string;
  value?: string;
  icon?: string;
  image: string;
  pro: boolean;
  lat: number;
  lng: number;
}

// Modal types
export type ModalType = "share" | "filter" | "preferences" | null;
