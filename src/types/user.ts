export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
  createdAt: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
  type: "home" | "work" | "other";
}

export interface SavedPayment {
  id: string;
  type: "card" | "upi";
  last4?: string;
  cardBrand?: string;
  upiId?: string;
  isDefault: boolean;
}
