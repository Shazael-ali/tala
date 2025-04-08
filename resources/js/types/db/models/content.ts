import type { ContentStatus } from "@/types/db/enums/content-status";

export type Content<A = any> = {
  id?: number;                // int(11)
  type?: string;              // varchar(255)
  status?: ContentStatus;     // enum('active','draft','pending','deleted')
  statusName?: string;        // Display status
  position?: number;          // int(11)
  attrs?: A;                  // longtext
  created_at?: number;        // int(11)
  updated_at?: number;        // int(11)
}
