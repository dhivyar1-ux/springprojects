import { Component,computed,signal,Signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
count = signal(0);
doublecount:Signal<number> = computed(() => this.count() * 2);
increment() {
  //this.count++;
  this.count.set(this.count()+1)
}
}
