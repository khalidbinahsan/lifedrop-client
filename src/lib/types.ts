export type Role = "donor" | "volunteer" | "admin";
export type UserStatus = "active" | "blocked";
export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

export interface AppUser {
  _id: string;
  name: string;
  email: string;
  image: string;
  role: Role;
  status: UserStatus;
  bloodGroup: string;
  district: string;
  upazila: string;
  createdAt?: string;
}

export interface DonationRequest {
  _id: string;
  requesterId?: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: DonationStatus;
  donor: { name: string; email: string } | null;
  createdAt: string;
  updatedAt: string;
}

export type DonationRequestInput = Pick<
  DonationRequest,
  | "recipientName"
  | "recipientDistrict"
  | "recipientUpazila"
  | "hospitalName"
  | "fullAddress"
  | "bloodGroup"
  | "donationDate"
  | "donationTime"
  | "requestMessage"
>;

export interface Paged<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Funding {
  _id: string;
  userName: string;
  userEmail: string;
  userImage?: string;
  amount: number;
  currency: string;
  createdAt: string;
}

export interface Donor {
  _id: string;
  name: string;
  email: string;
  image: string;
  bloodGroup: string;
  district: string;
  upazila: string;
}

export interface DashboardStats {
  totalDonors: number;
  totalRequests: number;
  totalFunding: number;
  byStatus: Partial<Record<DonationStatus, number>>;
  byBloodGroup: { bloodGroup: string; count: number }[];
  requestsOverTime: Record<"daily" | "weekly" | "monthly", { period: string; count: number }[]>;
}
