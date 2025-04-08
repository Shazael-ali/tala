import type { SettingType } from "@/types/db/enums/setting-type";

export type Setting = {
  id?: number;             // int(11)
  name?: string;           // varchar(255)
  value?: string;          // text
  type?: SettingType;      // enum('system','reference','user')
  typeName?: string;       // Display type
  section?: string;        // varchar(255)
  created_at?: number;     // int(11)
  updated_at?: number;     // int(11)
}
