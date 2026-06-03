import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Cart } from '../cart';

@Component({
  selector: 'app-product-item',
  imports: [],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css'
})
export class ProductItem {
  @Input() item!:string;
  constructor(private cartService:Cart) {}
  //@Output() add = new EventEmitter<string>();
  addToCart() {
   // this.add.emit(this.item)
   console.log(this.cartService.itemNames);
   this.cartService.add(this.item);
  }
}
