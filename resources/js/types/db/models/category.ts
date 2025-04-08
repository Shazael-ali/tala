import type { CategoryStatus } from "@/types/db/enums/category-status";

export type Category<A = any> = {
  id?: number;                 // int(11)
  type?: string;               // varchar(255)
  parent_id?: number;          // int(11)
  path?: string;               // varchar(255)
  status?: CategoryStatus;     // enum('active','draft','pending','deleted')
  statusName?: string;         // Display status
  position?: number;           // int(11)
  attrs?: A;                   // longtext
  created_at?: number;         // int(11)
  updated_at?: number;         // int(11)
}
