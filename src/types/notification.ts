// Notification related types
export interface Notification {
  id: number;
  userId: number;
  type: string;
  title: string;
  message: string;
  data: string; // JSON string
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateNotificationDto {
  type: string;
  title: string;
  message: string;
  data?: any;
}

export interface UnreadCountResponse {
  count: number;
}
