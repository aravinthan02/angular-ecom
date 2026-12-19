import { Component,OnInit,OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { FormBuilder, Validators, AbstractControl, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';



@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit,OnDestroy {

  form!: FormGroup;
  private valueChangesSub?:Subscription;

  constructor(private fb: FormBuilder,private snackBar:MatSnackBar) {}

  ngOnInit() {

    const saved = localStorage.getItem('registerForm');
    const data = saved ? JSON.parse(saved) : {};

    this.form = this.fb.group({
      name: [data.name || '', [Validators.required, Validators.minLength(3)]],
      age: [data.age || '', [Validators.required, Validators.min(18)]],
      email: [data.email || '', [Validators.required, Validators.email]],
      mobile: [data.mobile || '', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      city: [data.city || '', Validators.required],
      gender: [data.gender || '', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      terms: [data.terms || false, Validators.requiredTrue]}, { validators: this.passwordMatch });

      this.valueChangesSub = this.form.valueChanges.subscribe(val =>{
           const { password ,confirmPassword, ... safeData }= val;            
      localStorage.setItem('registerForm', JSON.stringify(safeData));
      });
    }
    ngOnDestroy(){
this.valueChangesSub?.unsubscribe();
    }

  passwordMatch(group: AbstractControl) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }     

  showError(controlName: string, errorMsg: string) {
    const control: AbstractControl | null = this.form.get(controlName);
    return control?.touched && control?.invalid ? errorMsg : '';
  }
  onSubmit() {
    if(this.form.valid){
             const { password ,confirmPassword, ... safeData } = this.form.value;
             console.log(safeData);
             this.form.reset(undefined, { emitEvent:false});
             localStorage.removeItem('registerForm');
           this.snackBar.open('Form Submitted Successfully ✅','close',{
              duration:2000,
              horizontalPosition:'right',
              verticalPosition:'top'
            }) }
    else{
      this.form.markAllAsTouched()
    }
}
}
