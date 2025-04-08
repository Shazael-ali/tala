export type ContentLocal<A = any> = {
  id?: number;             // int(11)
  content_id?: number;     // int(11)
  language?: string;       // varchar(255)
  title?: string;          // varchar(255)
  excerpt?: string;        // text
  blocks?: string;         // longtext
  plain_text?: string;     // longtext
  attrs?: A;               // longtext
  created_at?: number;     // int(11)
  updated_at?: number;     // int(11)
}
