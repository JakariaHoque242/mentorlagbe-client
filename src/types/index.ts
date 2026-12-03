export type UserRole = "student" | "tutor" | "admin";
export type UserPlan = "free" | "pro";
export type TuitionMode = "Online" | "Offline";
export type ApprovalStatus = "pending" | "approved" | "rejected";
export type ApplicationStatus = "pending" | "accepted" | "rejected";

export interface User {
  _id: string;
  id: string;
  name: string;
  email: string;
  image: string;
  role: UserRole;
  phone: string;
  bio: string;
  plan: UserPlan;
  bookmarkedTuitions: string[];
  createdAt: string;
}

export interface Review {
  id: string;
  studentName: string;
  studentEmail: string;
  studentImage?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Tuition {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: TuitionMode;
  location: string;
  monthlyFee: number;
  daysPerWeek: number;
  bannerImage: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  tutorImage?: string;
  tutorPlan?: UserPlan;
  approvalStatus: ApprovalStatus;
  isActive: boolean;
  reviews?: Review[];
  averageRating?: number;
  reviewCount?: number;
  createdAt: string;
}

export interface Application {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  monthlyFee: number;
  tutorName?: string;
  tutorEmail: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  studentPlan?: UserPlan;
  preferredSchedule: string;
  studentNote: string;
  status: ApplicationStatus;
  appliedAt: string;
}

export interface Payment {
  _id: string;
  userEmail: string;
  userName: string;
  userRole: UserRole;
  planName: string;
  amount: number;
  currency: string;
  transactionId: string;
  stripeSessionId: string;
  paymentStatus: "paid";
  paidAt: string;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
