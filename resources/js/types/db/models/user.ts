import type { UserStatus } from "@/types/db/enums/user-status";
import type { UserType } from "@/types/db/enums/user-type";

export type User = {
  id?: number;                       // int(11)
  username?: string;                 // varchar(255)
  password_hash?: string;            // varchar(255)
  password_reset_token?: string;     // varchar(255)
  status?: UserStatus;               // enum('enabled','disabled','pending')
  statusName?: string;               // Display status
  type?: UserType;                   // enum('developer','master','admin')
  typeName?: string;                 // Display type
  created_at?: number;               // int(11)
  updated_at?: number;               // int(11)
}
