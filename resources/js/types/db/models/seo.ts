export type Seo = {
  id?: number;              // int(11)
  target?: string;          // varchar(255)
  title?: string;           // varchar(255)
  description?: string;     // text
  keywords?: string;        // text
  is_default?: 0 | 1;       // tinyint(1)
  created_at?: number;      // int(11)
  updated_at?: number;      // int(11)
}
