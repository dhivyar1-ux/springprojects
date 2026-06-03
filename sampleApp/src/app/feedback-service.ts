import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  feedbackList:string[]=[];
  feedbackSubject = new BehaviorSubject<string[]>([]);
  feedback$=this.feedbackSubject.asObservable();
  addFeedback(fb:string){
    this.feedbackList.push(fb);
    this.feedbackSubject.next(this.feedbackList);
  }
}
