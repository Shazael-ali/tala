export type Queue = {
  id?: number;              // int(11)
  channel?: string;         // varchar(255)
  job?: any;                // longblob
  pushed_at?: number;       // int(11)
  ttr?: number;             // int(11)
  delay?: number;           // int(11)
  priority?: number;        // int(11) unsigned
  reserved_at?: number;     // int(11)
  attempt?: number;         // int(11)
  done_at?: number;         // int(11)
}
