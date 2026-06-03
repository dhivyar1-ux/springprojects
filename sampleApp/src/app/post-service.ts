import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface PostBody {
  id : number;
  name : string;
  username : string;
  email:string;
}

@Injectable({
  providedIn: 'root'
})

export class PostService {
   private apiUrl = "https://jsonplaceholder.typicode.com/users";
  constructor(private http:HttpClient) {}
  getPosts():Observable<PostBody[]> {
    return this.http.get<PostBody[]>(this.apiUrl)
  }
  getPost(id:number):Observable<PostBody>{
    return this.http.get<PostBody>(`${this.apiUrl}/${id}`)
  }

  addPost(post:Partial<PostBody>):Observable<PostBody> {
    return this.http.post<PostBody>(this.apiUrl,post)
  }
  
}
