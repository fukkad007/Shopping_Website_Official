// ============================================================
// FUKKAD — Order Types
// ============================================================

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "returned"
  | "refunded";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type PaymentMethod = "razorpay" | "cod";

export interface OrderAddress {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  variantId: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  quantity: number;
  price: number; // price at time of purchase
  total: number;
}

export interface ShippingInfo {
  providerCode: string;
  providerName: string;
  trackingId: string | null;
  trackingUrl: string | null;
  waybill: string | null;
  estimatedDelivery: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
}

export interface PaymentInfo {
  method: PaymentMethod;
  status: PaymentStatus;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  razorpaySignature: string | null;
  paidAt: string | null;
}

export interface Order {
  id: string;
  orderNumber: string; // Human-readable: FKD-20260504-001
  userId: string;

  // Status
  status: OrderStatus;

  // Items
  items: OrderItem[];

  // Pricing
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;

  // Coupon
  couponCode: string | null;
  couponDiscount: number;

  // Addresses
  shippingAddress: OrderAddress;
  billingAddress: OrderAddress;

  // Payment
  payment: PaymentInfo;

  // Shipping
  shipping: ShippingInfo | null;

  // Notes
  customerNote?: string;
  adminNote?: string;

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

// For order listings
export interface OrderSummary {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  total: number;
  itemCount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  customerName: string;
  createdAt: string;
}

// Return / Refund
export type ReturnStatus = "requested" | "approved" | "rejected" | "picked_up" | "refunded";

export interface Return {
  id: string;
  orderId: string;
  orderNumber: string;
  reason: string;
  status: ReturnStatus;
  refundAmount: number | null;
  requestedAt: string;
  resolvedAt: string | null;
}

// Coupon
export type CouponType = "percentage" | "fixed";

export interface Coupon {
  id: string;
  code: string;
  type: CouponType;
  value: number; // percentage (e.g. 10) or fixed amount (e.g. 100)
  minOrderValue: number;
  maxDiscount: number | null; // cap for percentage coupons
  usageLimit: number | null;
  usedCount: number;
  validFrom: string;
  validTo: string;
  active: boolean;
  createdAt: string;
}
