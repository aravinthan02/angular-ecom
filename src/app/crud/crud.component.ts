import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { TaskService } from '../task.service';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent  {

  constructor(private fb:FormBuilder){}



  form = this.fb.group({
    

    name:['', [Validators.required,Validators.minLength(4)]],

    email:['',[Validators.required,Validators.email]],

    password:['',[Validators.required,Validators.minLength(6)]],

    confirmPassword:['',[Validators.required]]
  },{Validators:this.passwordMatch})


passwordMatch(group:AbstractControl){

  const pass = group.get('password')?.value;

  const confirm = group.get('confirmPassword')?.value;

  return pass === confirm? null: {mismatch:true};
}


showError(name:string):boolean {
  const control = this.form.get(name)
  return !!(control && control.touched && control.invalid)

}

onSubmit(){
  if(this.form.invalid){
    this.form.markAllAsTouched();
    return;
  }
  console.log(this.form.value);
  this.form.reset();
  
}



}

