import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements OnInit {
  id!:string|null
  constructor(private route:ActivatedRoute) {}
ngOnInit(): void {
  this.id = this.route.snapshot.paramMap.get('id')
}
}
