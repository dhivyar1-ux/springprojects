import { Component,Input, OnInit } from '@angular/core';
import { Listdisplay } from '../listdisplay';

@Component({
  selector: 'app-comp2',
  imports: [],
  templateUrl: './comp2.html',
  styleUrl: './comp2.css'
})
export class Comp2 implements OnInit{
//@Input() fromParent:string[]=[]
fromParent:string[] = [];
constructor(private listService:Listdisplay) {}
ngOnInit(): void {
  this.listService.obsobj.subscribe((textvalue) => {
    this.fromParent = textvalue
  })
}
}
