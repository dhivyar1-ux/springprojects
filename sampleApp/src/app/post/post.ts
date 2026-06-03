import { Component, OnInit } from '@angular/core';
import { PostBody, PostService } from '../post-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post',
  imports: [CommonModule,FormsModule],
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class Post implements OnInit {
  posts:PostBody[] = []
  post!:PostBody;
  constructor(private postService:PostService){}
  ngOnInit(): void {
    this.postService.getPosts().subscribe((data) => {
      this.posts = data
    })
   //this.postService.getPost(4).subscribe((data) => {
   // this.post = data
   //})
  }
 /* newPost:Partial<PostBody> = {'title':"",'body':"",userId:1}
  submitPost(){
    this.postService.addPost(this.newPost).subscribe((createdData) => {
      this.posts.unshift(createdData)
      this.newPost={'title':"",'body':"",userId:1}
    })
  }*/
}
