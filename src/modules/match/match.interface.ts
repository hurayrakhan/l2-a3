export interface Match {
  match_id: number;
  fixture: string;
  tournament_category: string;
  base_ticket_price: number;
  match_status: "Available" | "Selling Fast" | "Sold Out" | "Postponed";
}
