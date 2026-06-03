import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-profileeditor',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './profileeditor.html',
  styleUrl: './profileeditor.css'
})
export class Profileeditor implements OnInit {
  profileForm!:any;

  ngOnInit(): void {
    
this.profileForm = new FormGroup({
  firstName : new FormControl('',[Validators.required,Validators.minLength(4)]),
  lastName : new FormControl('')
})
  }

resetName() {
   this.profileForm.setValue({firstName:"",lastName:""})
}
onSubmit(data:FormGroup){
let formData = { firstName: data.value.firstName,
       		lastName: data.value.lastName
}
    console.log(formData)
              this.profileForm.setValue({firstName:"",lastName:""})
  }

}
