export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export const DONATION_STATUSES = ["pending", "inprogress", "done", "canceled"] as const;

export const STATUS_LABEL: Record<string, string> = {
  pending: "Pending",
  inprogress: "In progress",
  done: "Done",
  canceled: "Canceled",
};

export const CONTACT = {
  phone: "+880 1700-000 911",
  email: "hello@lifedrop.org",
  address: "House 12, Road 5, Dhanmondi, Dhaka 1205",
};
