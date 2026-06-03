import { Component, OnInit } from '@angular/core';
import { Customer } from '../../service/customer';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-get-all-customers',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './get-all-customers.html',
  styleUrl: './get-all-customers.css',
})
export class GetAllCustomers implements OnInit {
  customers: any = [];
  constructor(private customerService: Customer) {}

	ngOnInit() {
		this.getAllCustomers();
  }

  getAllCustomers() {
    this.customerService.getAllCustomers().subscribe((res)=>{
      console.log(res);
	    this.customers = res;
    })
  }
}
