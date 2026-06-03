import { CommonModule } from '@angular/common';
import { Component,Output,EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Listdisplay } from '../listdisplay';

@Component({
  selector: 'app-comp1',
  imports: [FormsModule,CommonModule],
  templateUrl: './comp1.html',
  styleUrl: './comp1.css'
})
export class Comp1 {
listElems:string='';
//@Output() toParent = new EventEmitter<string>();
constructor(private listService:Listdisplay) {}

onSave(){
 // this.toParent.emit(this.listElems);
 this.listService.addString(this.listElems)
  this.listElems='';
}
}
