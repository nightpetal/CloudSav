export interface IUser {
  id: string;
  email: string;
  passwordHash: string;
  storageLimit: number;
  role: "admin" | "user";
}
