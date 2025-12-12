export default interface User {
  _id: string;
  name: string;
  email: string;
  age: number;
  address: string;
  password: string;
}

export interface UserResponse {
  users: User[];
}

export interface UpdateUserResponse {
  message: string;
  updatedUser: User;
}

export interface DeleteUserResponse {
  message: string;
}

export interface AddUserResponse {
  message: string;
}
