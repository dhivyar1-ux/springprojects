import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeedbackService } from '../feedback-service';

@Component({
  selector: 'app-feedback-form',
  imports: [FormsModule],
  templateUrl: './feedback-form.html',
  styleUrl: './feedback-form.css'
})
export class FeedbackForm {
feedbackText:string="";
constructor(private fbService:FeedbackService) {}
sendFeedback(){
  this.fbService.addFeedback(this.feedbackText)
  this.feedbackText='';
}
}
