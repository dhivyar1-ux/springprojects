import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

const BASIC_URL = ["http://localhost:8080"];

@Injectable({
  providedIn: 'root',
})

export class Customer {
  constructor(private http: HttpClient) {}

	postCustomer(customer: any): Observable<any> {
		return this.http.post(BASIC_URL+"/customer",customer);
  }

  getAllCustomers(): Observable<any> {
	  return this.http.get(BASIC_URL+"/customer");
  }  
}
