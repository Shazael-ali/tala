export type FriendlyUrl = {
  id?: number;             // int(11)
  target?: string;         // varchar(255)
  name?: string;           // varchar(255)
  pattern?: string;        // varchar(255)
  route?: string;          // varchar(255)
  params?: string;         // longtext
  created_at?: number;     // int(11)
  updated_at?: number;     // int(11)
}
