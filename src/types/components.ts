// Component prop types
export interface AppInnerProps {}

export type ModalType = "filter-preferences" | "card-challenge" | null;

export interface ProfileMenuProps {
  logged?: boolean;
}

export interface MenuProps {}

export interface SidebarProps {
  menu: boolean;
  setMenu: (menu: boolean) => void;
  showProfileMenu: boolean;
  setShowProfileMenu: (show: boolean) => void;
  onSmToggle: (sm: boolean) => void;
  sm: boolean;
  isFeedPage: boolean;
}

export interface ShareProps {}

export interface CardChallengeProps {
  setModal: (modal: ModalType) => void;
}

export interface NotificationItem {
  id: string;
  title: string;
  text: string;
  time?: string;
  date?: string;
  status?: string;
}

export interface NotificationsProps {
  logged?: boolean;
}
