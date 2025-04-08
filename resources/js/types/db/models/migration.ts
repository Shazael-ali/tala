export type Migration = {
  version?: string;        // varchar(180)
  apply_time?: number;     // int(11)
}
