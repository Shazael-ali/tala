
import type { User as DbUser } from "../db/models/user";
import type { Session as UserAuthSession } from "../db/models/session";
import type { Admin as UserProfileAdmin } from "../db/models/admin";

export type Profile<A = any> = Admin<A>;

export interface User<T extends Profile = any> extends DbUser {
  sessions?: Array<Session>;
  admin?: Admin;
}

export interface Session<T extends Profile = any> extends UserAuthSession {
  user?: User<T>;
}

export interface Admin<A = any> extends UserProfileAdmin {
  user?: User<Admin>;
}
