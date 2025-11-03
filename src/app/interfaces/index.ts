import { AuthMode } from "../enums";

export interface ITask {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
}

export interface ICreateTask {
  title: string;
  description: string;
}

export interface IUpdateTask {
  id: string;
  title: string;
  description: string;
}

export interface ICredentials {
  email: string;
  password: string;
}

export interface IUser {
  id: string;
  email: string;
}

export interface AuthFormProps {
  mode: AuthMode;
  onSuccess?: () => void;
}
