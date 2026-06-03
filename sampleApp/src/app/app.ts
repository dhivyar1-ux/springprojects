import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Comp2 } from './comp2/comp2';
import { Comp1 } from './comp1/comp1';
import { ProductList } from './product-list/product-list';
import { Post } from './post/post';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule,Post],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sampleApp');
 }