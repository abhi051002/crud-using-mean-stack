import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import User, {
  UserResponse,
  UpdateUserResponse,
  DeleteUserResponse,
  AddUserResponse,
} from '../types/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  apiUrl = 'http://localhost:3000';
  httpClient = inject(HttpClient);
  constructor() {}

  getUser() {
    return this.httpClient.get<UserResponse>(this.apiUrl + '/user-list');
  }

  updateUser(user_id: string, user: User) {
    return this.httpClient.put<UpdateUserResponse>(
      this.apiUrl + '/user/' + user_id,
      user
    );
  }

  deleteUser(user_id: string) {
    return this.httpClient.delete<DeleteUserResponse>(
      this.apiUrl + '/delete-user/' + user_id
    );
  }

  addUser(user: User) {
    return this.httpClient.post<AddUserResponse>(this.apiUrl + '/users', user);
  }
}
