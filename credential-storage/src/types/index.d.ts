export interface Credential {
  username: string;
  password: string;
  service: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}