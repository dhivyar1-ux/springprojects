import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-for-example',
  imports: [FormsModule,CommonModule],
  template: `<ul>
      <li *ngFor="let user of users; trackBy: trackByUserId">
        {{ user.id }} - {{ user.name }}
      </li>
    </ul>

    <button (click)="shuffle()">Shuffle Users</button>
`,
  styleUrl: './ng-for-example.css'
})
export class NgForExample {
users = [
    { id: 1, name: 'Alice'},
    { id: 2, name: 'Bob'},
    { id: 3, name: 'Charlie'}
  ];

  trackByUserId(index: number, user: any): number {
    return user.id; // unique identifier
  }

  shuffle() {
    // reverse the array, but keep same objects
    this.users = [...this.users].reverse();
  }
}
