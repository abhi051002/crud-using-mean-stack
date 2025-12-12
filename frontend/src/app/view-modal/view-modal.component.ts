import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose
} from '@angular/material/dialog';
import User from '../types/user';

@Component({
  selector: 'app-view-modal',
  standalone: true,
  imports: [MatDialogTitle, MatDialogContent,MatDialogActions,MatDialogClose],
  templateUrl: './view-modal.component.html',
  styleUrl: './view-modal.component.scss',
})
export class ViewModalComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: User) {}
}
