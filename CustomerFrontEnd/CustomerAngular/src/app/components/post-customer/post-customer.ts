import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Customer } from '../../service/customer';

@Component({
  selector: 'app-post-customer',
  imports: [ReactiveFormsModule],
  templateUrl: './post-customer.html',
  styleUrl: './post-customer.css',
})
export class PostCustomer implements OnInit{
  postCustomerForm!: FormGroup;

	constructor(private customerService:Customer,private fb: FormBuilder,private router:Router) {}
	
  ngOnInit() {
	  this.postCustomerForm = this.fb.group ({
		  name: [null, [Validators.required]],
		  phone: [null, [Validators.required]],
		  email: [null, [Validators.required, Validators.email]]
	  })
  }

  postCustomer() {
	  console.log(this.postCustomerForm.value);
	  this.customerService.postCustomer(this.postCustomerForm.value).subscribe((res)=>{
      console.log(res);
      this.router.navigateByUrl("/")
    })
  }
}
