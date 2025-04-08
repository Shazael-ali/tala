export type Menu<A = any> = {
  id?: number;             // int(11)
  name?: string;           // varchar(255)
  backup?: 0 | 1;          // tinyint(1)
  attrs?: A;               // longtext
  created_at?: number;     // int(11)
  updated_at?: number;     // int(11)
}
