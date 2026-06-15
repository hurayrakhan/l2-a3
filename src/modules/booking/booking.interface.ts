export interface Booking {
  booking_id: number;
  user_id: number;
  match_id: number;
  seat_number: string | null;
  payment_status: "Pending" | "Confirmed" | "Cancelled" | "Refunded" | null;
  total_cost: number;
}
