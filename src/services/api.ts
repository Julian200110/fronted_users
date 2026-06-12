import axios from "axios";
import type {
  AuthResponse,
  LoginCredentials,
  ProfileUpdate,
  RegisterPayload,
  User,
} from "../types";

const http = axios.create({ baseURL: "/api/v1" });

http.interceptors.response.use(
  (res) => res,
  (err) =>
    Promise.reject(
      new Error(err.response?.data?.body || "No se pudo conectar con el servidor")
    )
);

interface ApiUser {
  id?: number | string;
  name?: string;
  phoneNumber?: string;
  email?: string;
}

function mapUser(u: ApiUser, email = ""): User {
  return {
    id: String(u.id ?? ""),
    fullName: u.name ?? "",
    email: u.email ?? email,
    phone: u.phoneNumber ?? "",
  };
}

function mapLogs(l: any): any {
  return {
    body: l.body,
  };
}
function authHeader(token: string) {
  return { headers: { Authorization: `Bearer ${token}` } };
}

export const api = {
  async login({ email, password }: LoginCredentials): Promise<AuthResponse> {
    const { data } = await http.post<{ body: { token: string; user: ApiUser } }>(
      "/auth/login",
      { email, password }
    );
    const { token, user } = data.body;
    const fullUser = await api.getUser(String(user.id), token);
    const logs = await api.getLogs(token);
    localStorage.setItem("logs", JSON.stringify(logs));
    return { token,  user: { ...fullUser, email: user.email ?? email }};
  },

  async getUser(id: string, token: string): Promise<User> {
    const { data } = await http.get<{ body: ApiUser }>(
      `/users/${id}`,
      authHeader(token)
    );
    return mapUser(data.body);
  },

  async getLogs( token: string): Promise<User> {
    const { data } = await http.get<{ body: ApiUser }>(
      `/audit`,
      authHeader(token)
    );
    localStorage.setItem("logs", JSON.stringify(data.body));
    return mapLogs(data);
  },

  async register({ fullName, phone, email, password }: RegisterPayload): Promise<void> {
    await http.post("/users/", {
      name: fullName,
      phoneNumber: phone,
      email,
      password,
    });
  },

  async updateProfile(
    id: string,
    changes: ProfileUpdate,
    token: string
  ): Promise<void> {
    await http.post(
      `/users/${id}`,
      {
        name: changes.fullName,
        phoneNumber: changes.phone,
        email: changes.email,
      },
      authHeader(token)
    );
  },

  async logout(token: string): Promise<void> {
    await http.post("/auth/logout", null, authHeader(token));
  },
};
