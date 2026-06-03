import { Component, OnInit } from '@angular/core';
import { FeedbackService } from '../feedback-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feedback-list',
  imports: [CommonModule],
  templateUrl: './feedback-list.html',
  styleUrl: './feedback-list.css'
})
export class FeedbackList implements OnInit {
fbList:string[]=[];
constructor(private fbService:FeedbackService) {}
ngOnInit(): void {
  this.fbService.feedback$.subscribe(f => {
    this.fbList=f;
  });
}
}
