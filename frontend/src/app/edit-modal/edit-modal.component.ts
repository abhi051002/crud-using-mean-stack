import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
} from '@angular/material/dialog';
import User from '../types/user';

@Component({
  selector: 'app-edit-modal',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
  ],
  templateUrl: './edit-modal.component.html',
  styleUrl: './edit-modal.component.scss',
})
export class EditModalComponent {
  form: FormGroup;
  private readonly originalData: User;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: User,
    private readonly dialogRef: MatDialogRef<EditModalComponent>,
    private readonly fb: FormBuilder
  ) {
    this.originalData = { ...data };
    this.form = this.fb.nonNullable.group({
      name: [this.data.name, Validators.required],
      email: [this.data.email, [Validators.required, Validators.email]],
      age: [this.data.age, Validators.required],
      address: [this.data.address, Validators.required],
    });
  }
  hasChanges(): boolean {
    const currentValues = this.form.getRawValue();
    return (
      currentValues.name !== this.originalData.name ||
      currentValues.email !== this.originalData.email ||
      currentValues.age !== this.originalData.age ||
      currentValues.address !== this.originalData.address
    );
  }

  save() {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value);
  }
}
