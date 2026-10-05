export interface CoachRow {
  id?: string;
  avatar: string;
  name: string;
  total_appointments: string;
  total_spent: string;
  bio: string;
  categories?: string[];
  min_price?: string | null;
  max_price?: string | null;
  created_at?: string | null;
  type?: string | null;
  status?: string | null;
  service?: {
    user?: {
      name?: string;
      avatar?: string;
    };
  };
  user?: {
    name?: string;
    avatar?: string;
  };
  slot?: {
    start_time?: string;
  };
  appointment_id?: string;
  description?: string;
  amount?: string;
  orderId?: string;
  avater?: string;
  category?: string;
  hiredDate?: {
    date?: string;
  };
  appointmentTime?: string;
  customer_id?: string;
  customer_avatar?: string;
  customer_name?: string;
  ServiceType?: string;
  appointmentDate?: string;
  timeleft?: string;
  price?: string;
  services?: [
    {
      price?: string;
    }
  ];
  subscription_details?: [
    {
      startDate?: string;
      endDate?: string;
      price?: string;
    }
  ];
  // customer_id? :string;
  coach_id?:string;
  approved_at?:string;
}
  
  export type TableRowRenderer<T> = (item: T, index?: number) => React.ReactNode;

