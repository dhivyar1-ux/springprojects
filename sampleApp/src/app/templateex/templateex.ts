import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-templateex',
  imports: [CommonModule,FormsModule],
  templateUrl: './templateex.html',
  styleUrl: './templateex.css'
})
export class Templateex {
  model = { firstName: '' };

  onSubmit(v: any) {
    console.log('submitted', v);
  }
}
