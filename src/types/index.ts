export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export type ProfileUpdate = Partial<
  Pick<User, "fullName" | "email" | "phone">
>;

export interface AuthResponse {
  user: User;
  token: string;
}
