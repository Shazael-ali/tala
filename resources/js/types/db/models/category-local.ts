export type CategoryLocal<A = any> = {
  id?: number;              // int(11)
  category_id?: number;     // int(11)
  language?: string;        // varchar(255)
  title?: string;           // varchar(255)
  excerpt?: string;         // text
  attrs?: A;                // longtext
  created_at?: number;      // int(11)
  updated_at?: number;      // int(11)
}
