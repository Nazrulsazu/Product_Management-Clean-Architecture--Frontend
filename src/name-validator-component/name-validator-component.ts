import { Component,EventEmitter,Input,Output,inject } from '@angular/core';
import { LoaderService } from '../app/Service/loader-service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-name-validator-component',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './name-validator-component.html',
  styleUrls: ['./name-validator-component.css']
})
export class NameValidatorComponent {

@Output () productValidated =new EventEmitter<{valid:boolean,message?:string,data:string}>();
productName: string ='';
errorMessage: string = '';

private loaderService = inject(LoaderService);
private http = inject(HttpClient);

setName(name:string){
  this.productName=name;
}
resetName():void{

  this.productName='';
}
private isValidName(name:string):boolean{
  const nameRegex=/^[A-Za-z\s]{2,}$/;
  return nameRegex.test(name);
}
clearError():void{
  this.errorMessage='';
}

validateAndSave():void{
  this.clearError();

  if(!this.productName|| !this.isValidName(this.productName))
  {this.productValidated.emit({
    valid:false,
    message:'Invalide name:Only letters and spaces are allowed',
    data: this.productName,
  });
    this.errorMessage= 'Invalid name: Only letters and space allowed';
    console.log(this.errorMessage);
   
    return;
  }
  else{
    this.productValidated.emit({valid:true,data:this.productName});
  }
  this.loaderService.setLoading(true);

}
}
