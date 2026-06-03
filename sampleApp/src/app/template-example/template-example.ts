import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-example',
  imports: [FormsModule,CommonModule],
  template: `
    <form #f="ngForm" (ngSubmit)="onSubmit(firstName)">
      <input name="firstName" [(ngModel)]="model.firstName" #firstName="ngModel" required minlength=4>
      <div *ngIf="firstName.invalid && firstName.touched">
        <small *ngIf="firstName.errors?.['minlength']">Min length is 10 characters</small>
        <small *ngIf="firstName.errors?.['required']">First name is required</small>
      </div>
      <button [disabled]="f.invalid">Submit</button>
    </form>
  `,
  styleUrl: './template-example.css'
})
export class TemplateExample {
model = { firstName: '' };

  onSubmit(v: any) {
    console.log('submitted', v);
  }
}
