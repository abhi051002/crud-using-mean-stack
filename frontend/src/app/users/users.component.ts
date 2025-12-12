import { Component, inject, OnInit } from '@angular/core';
import User from '../types/user';
import { UserService } from '../services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { ViewModalComponent } from '../view-modal/view-modal.component';
import { EditModalComponent } from '../edit-modal/edit-modal.component';
import { DeleteModalComponent } from '../delete-modal/delete-modal.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AddModalComponent } from '../add-modal/add-modal.component';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
  standalone: true,
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null;
  userService = inject(UserService);
  dialog = inject(MatDialog);
  snackBar = inject(MatSnackBar);

  openViewDialog(user: User) {
    this.dialog.open(ViewModalComponent, {
      data: {
        name: user.name,
        email: user.email,
        age: user.age,
        address: user.address,
      },
    });
  }

  openEditDialog(user: User) {
    const dialogRef = this.dialog.open(EditModalComponent, {
      width: '450px',
      data: user,
    });

    dialogRef.afterClosed().subscribe((updated) => {
      if (!updated) return;

      this.userService.updateUser(user._id, updated).subscribe((result) => {
        this.loadUsers();
        this.snackBar.open(result.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top',
          panelClass: ['success-snackbar'],
        });
      });
    });
  }

  openDeleteDialog(user: User) {
    const dialogRef = this.dialog.open(DeleteModalComponent, {
      data: user.name,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      if (result == 'YES') {
        this.userService.deleteUser(user._id).subscribe((result) => {
          this.loadUsers();
          this.snackBar.open(result.message, 'Close', {
            duration: 3000,
            horizontalPosition: 'end',
            verticalPosition: 'top',
            panelClass: ['success-snackbar'],
          });
        });
      }
    });
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(AddModalComponent, {
      width: '450px',
    });

    dialogRef.afterClosed().subscribe((newUser) => {
      if (!newUser) return;

      this.userService.addUser(newUser).subscribe((result) => {
        this.loadUsers();
        this.snackBar.open(result.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'end',
          verticalPosition: 'top',
          panelClass: ['success-snackbar'],
        });
      });
    });
  }

  ngOnInit() {
    this.loadUsers();
  }

  private loadUsers() {
    this.userService.getUser().subscribe((result) => {
      this.users = result.users;
    });
  }
}
