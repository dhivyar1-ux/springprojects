import { AfterContentInit, Component, ContentChildren, ElementRef,OnInit,QueryList } from '@angular/core';

@Component({
  selector: 'app-simple-message',
  imports: [],
  templateUrl: './simple-message.html',
  styleUrl: './simple-message.css'
})
export class SimpleMessage implements AfterContentInit {
@ContentChildren('messageContent') messageElements!:QueryList<ElementRef>
ngAfterContentInit(): void {
  this.messageElements.forEach(elem => {
    console.log('Projected content from parent',elem.nativeElement.textContent)
  })
}
}
