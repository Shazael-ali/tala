export type Session = {
  id?: number;             // int(11)
  identifier?: string;     // varchar(255)
  user_id?: number;        // int(11)
  token?: string;          // varchar(500)
  jwt?: string;            // text
  os?: string;             // varchar(255)
  browser?: string;        // varchar(255)
  device?: string;         // varchar(255)
  ip?: string;             // varchar(255)
  start_time?: string;     // datetime
  active?: 0 | 1;          // tinyint(1)
  created_at?: number;     // int(11)
  updated_at?: number;     // int(11)
}
