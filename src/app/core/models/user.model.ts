import { UserRole } from '../enums/user-role.enum';

export interface User {
  id: string;
  username: string;
  email: string;
  roleId: string;
  role: UserRole | string;
  permissions: string[];
  departmentId: string;
  isActive: boolean;
  lastLogin?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

export interface JwtPayload {
  sub: string;
  username: string;
  role: string;
  permissions: string[];
  departmentId: string;
  exp: number;
  iat: number;
}
