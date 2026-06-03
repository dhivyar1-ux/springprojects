import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private cartSubject = new BehaviorSubject<string[]>([]);
  itemNames=this.cartSubject.asObservable();

  add(name:string) {
    const currentItems = this.cartSubject.getValue();
    this.cartSubject.next([...currentItems,name]);
  }
}
