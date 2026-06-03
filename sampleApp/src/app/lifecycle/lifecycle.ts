import { CommonModule } from '@angular/common';
import { Component,Input,OnInit, SimpleChanges} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lifecycle',
  imports: [FormsModule],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.css'
})
export class Lifecycle implements OnInit 
{
@Input() name!:string;
age:number=0;
  constructor() {
  	console.log(this.name);
  	console.log("constructor fired!");
  }
  ngOnInit() {
  	console.log("name is "+this.name);
  	console.log("ngOnInit is fired!");
  }
  ngOnChanges(changes:SimpleChanges){
    console.log("name is "+this.name);
  	console.log("Onchanges fired!",changes['name']);
  }
  ngDoCheck() {
    console.log("name is "+this.name);
    console.log("age is "+this.age);
  	console.log("DoCheck fired!");
  }
}
