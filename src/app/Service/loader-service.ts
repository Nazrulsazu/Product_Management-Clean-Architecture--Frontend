import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  private minSpinnerTime =1000;
  private spinnerTimeout:any;
  
  private loading = new BehaviorSubject<boolean>(false);
  loading$ =  this.loading.asObservable();

  setLoading(isLoading:boolean){
     this.loading.next(isLoading);
    // if(isLoading){
   
    //  this.loading.next(isLoading);
    // if(this.spinnerTimeout){
    //   clearTimeout(this.spinnerTimeout);
    // }
    // }
    // else{
    //   this.spinnerTimeout = setTimeout(()=>
    //   {this.loading.next(false);},
    //   this.minSpinnerTime
    // );
    // }
  }
}
