export const GRADES = [
  "all",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
] as const;

export const ADMIN_REVIEW_STATUSES = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
} as const;

export const TERMS = ["TERMS", "PRIVACY"] as const;

export type TERMS_TYPE = (typeof TERMS)[number];

export const REVIEW_STATUSES = ["all", "pending", "approved", "rejected"];

export type REVIEW_STATUS = (typeof REVIEW_STATUSES)[number];

export type GRADE = (typeof GRADES)[number];

export const USER_ROLES = ["admin", "student"] as const;
export type USER_ROLE_TYPES = (typeof USER_ROLES)[number];

export type CONTRIBUTION_STATUS = REVIEW_STATUS;

export const REVIEW_STATUS_META: Record<
  CONTRIBUTION_STATUS,
  {
    label: string;
    className: string;
  }
> = {
  all: {
    label: "All",
    className: "text-muted-foreground",
  },
  pending: {
    label: "Pending",
    className: "text-yellow-500",
  },
  approved: {
    label: "Approved",
    className: "text-green-600",
  },
  rejected: {
    label: "Rejected",
    className: "text-red-600",
  },
};
