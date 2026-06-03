import { Component, OnInit } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import { CommonModule } from '@angular/common';
import { Cart } from '../cart';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule,ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit{
  products = ["teddy bear","toy car","buidling blocks"]
  cart:string[]=[];
  constructor(private cartService:Cart) {}

  ngOnInit(): void {
    this.cartService.itemNames.subscribe((items)=>{
      this.cart = items;
    });
  }
 /* addToParentCart(prod:string) {
    if (this.cart.includes(prod)) {
      alert("Already added in cart")
    } else {
      this.cart.push(prod)
    }
  }*/
}
