import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Listdisplay {
  private namesSubject = new BehaviorSubject<string []>([]);
  obsobj=this.namesSubject.asObservable();
  addString(name:string) {
    const currStr = this.namesSubject.getValue(); 
    const updatedStr = [...currStr,name] 
    this.namesSubject.next(updatedStr)
  }
}
