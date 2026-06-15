export interface User {
  user_id: number;
  full_name: string;
  email: string;
  role: "Ticket Manager" | "Football Fan";
  phone_number: string | null;
}
