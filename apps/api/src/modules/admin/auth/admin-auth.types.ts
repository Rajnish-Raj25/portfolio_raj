import { AdminUser } from "../../../database/entities";

export type AdminRequest = {
  headers: {
    cookie?: string;
    origin?: string;
  };
  method: string;
  adminUser?: AdminUser;
};

export type HeaderResponse = {
  setHeader(name: string, value: string): void;
};

export const ADMIN_SESSION_COOKIE = "portfolio_admin_session";
