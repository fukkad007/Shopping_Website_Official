// ============================================================
// FUKKAD — User Types
// ============================================================

export type UserRole = "customer" | "admin";

export interface Address {
  id: string;
  userId: string;
  label?: string; // "Home", "Work", etc.
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  avatarUrl: string | null;
  role: UserRole;
  addresses: Address[];

  // Stats (for admin view)
  orderCount?: number;
  totalSpent?: number;

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

// Auth session user (lightweight)
export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl: string | null;
}

// Support Ticket
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high";

export interface SupportTicket {
  id: string;
  userId: string;
  orderId: string | null;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  messages: SupportMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface SupportMessage {
  id: string;
  ticketId: string;
  senderRole: UserRole;
  senderName: string;
  message: string;
  createdAt: string;
}

// Hero Slide (admin-managed)
export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  position: number;
  active: boolean;
}

// Review
export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  approved: boolean;
  createdAt: string;
}
