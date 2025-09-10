import { Component,forwardRef,Input, OnInit } from '@angular/core';
import { NG_VALIDATORS, NG_VALUE_ACCESSOR,ControlValueAccessor,Validators,AbstractControl,ValidationErrors, FormControl, ValidatorFn,ReactiveFormsModule, Validator} from '@angular/forms';

@Component({
  selector: 'app-name-validator-component',
  standalone:true,
  imports:[ReactiveFormsModule],
  templateUrl: './name-validator-component.html',
  styleUrls: ['./name-validator-component.css'],
  providers:[
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(()=> NameValidatorComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(()=> NameValidatorComponent),
      multi:true
    }
    
  ]
})
export class NameValidatorComponent implements ControlValueAccessor,Validator{

productName: string ='';
disabled= false;

// private loaderService = inject(LoaderService);
private onChange: (value: string)=> void = () =>{};
private onTouched: () => void = () => {};
// @Input() control!: FormControl;
@Input() placeholder: string ='';
@Input() nameValidation: boolean = false;
@Input() required : boolean = false;
// ngOnInit(): void {
//   const validators : ValidatorFn[]=[];
//   if (this.required) {
//       validators.push(Validators.required);
//     } 
//   if (this.nameValidation){
//       validators.push((control) => {
//           console.log('Validator running with value:', control.value);
//         if(!control.dirty && !control.touched){
//           return null;
//          }
//         const nameRegex = /^[A-Za-z\s]+$/;
//         return nameRegex.test(control.value)
//           ? null
//           : { invalidName: 'Only letters and spaces are allowed' };
//       });
//   }
  // if (this.control) {
  //   this.control.setValidators(validators);
  //   this.control.updateValueAndValidity({ emitEvent: false });
  // }
 
//}
writeValue(value: string): void {
  this.productName = value;
}

registerOnChange(form:any):void {
  this.onChange = form;
}

registerOnTouched(form:any):void{
  this.onTouched = form;
}

onInput(event: Event):void{
  const newValue = (event.target as HTMLInputElement).value;
  this.productName = newValue;
  this.onChange(newValue);
  this.onTouched();
}

validate(control : AbstractControl):ValidationErrors| null{
  if(!control.dirty && !control.touched){
    return null;
  }
  const nameRegex = /^[A-Za-z\s]+$/;
  return nameRegex.test(this.productName)
  ?null : {invalidName: 'Only letters and spaces are allowed'};
}
// validate(control : AbstractControl):ValidationErrors | null{
//   if(this.required && !control.value){
//     return {required: true};
//   }
//    if (this.nameValidation && control.value) {
//       const nameRegex = /^[A-Za-z\s]+$/;
//       return nameRegex.test(control.value)
//         ? null
//         : { invalidName: 'Only letters and spaces are allowed' };
//     }

//     return null;
//   }
}

