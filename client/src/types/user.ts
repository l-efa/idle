import type { User } from "firebase/auth";

// auth context
export interface AppUser extends User {
  role?: "user" | "tester" | "moderator" | "admin";
  username?: string;
}

// usedfor loginform data
export interface LoginFormData {
  username: string;
  password: string;
}

// used for registerform data
export interface RegisterData {
  username: string;
  email: string;
  password: string;
  password2: string;
}
