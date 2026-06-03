import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ngifsimple',
  imports: [CommonModule],
  template: `<button (click)="show = !show">{{show ? 'hide' : 'show'}}</button>  
    	show = {{show}}  
    		<br>  
    		<div *ngIf="show">Text to show</div> 
`,
  styleUrl: './ngifsimple.css'
})
export class Ngifsimple {
show: boolean = true;  
}
