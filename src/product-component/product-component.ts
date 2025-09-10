import { Component, inject, OnInit, ViewChild} from '@angular/core';
import { ProductService,Product } from '../app/Service/product-service';
import { CommonModule } from '@angular/common';
import { FormGroup, FormsModule,Validators,ValidationErrors,AbstractControl,ValidatorFn,FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CategoryService,Category } from '../app/Service/category-service';
import { NameValidatorComponent } from '../name-validator-component/name-validator-component';

// function nameValidator(): ValidatorFn {
//   return (control: AbstractControl): ValidationErrors | null => {
//     const rawValue = control.value;
//     if (rawValue == null || rawValue === '') return null; // Let required handle empty

//     const value = String(rawValue).trim();
//     const regex = /^[A-Za-z\s]+$/;

//     return regex.test(value)
//       ? null
//       : { invalidName: 'Only letters and spaces are allowed' };
//   };
// }


@Component({
  selector: 'app-product-component',
  standalone:true,
  imports: [CommonModule,ReactiveFormsModule,NameValidatorComponent],
  templateUrl: './product-component.html',
  styleUrls: ['./product-component.css']
})
export class ProductComponent implements OnInit {
// @ViewChild('nameValidator') nameValidator!: NameValidatorComponent;
  products: Product[]=[];
categories: Category[]=[];
filteredPrducts: Product[]=[];
searchId: number|null=null;
error ='';
isEditMode = false;
filterCategory : string ="";
filterCategoryId?: number;
filterDate? : string;
validationError:string = '';
modalMessage:string = '';
resetValue: string | null ='';
productForm!:FormGroup;
productFilter!:FormGroup;
newProduct: Product ={
      id: 0,
    productName: '',
    price: 0,
    unit: 0,
    discount: 0,
    description: '',
    productImage: '',
    categoryName: '',
    categoryId: 0,
    expiredDateTime:null   
  }

  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private form = inject(FormBuilder);
  ngOnInit(): void {
    this.initializeForm();
    this.loadProducts();
    this.loadCategories();
  }

  initializeForm():void{
    this.productForm = this.form.group({
      id:[0],
      productName: ['',{validators:[Validators.required],
        updateOn:'submit'
      }],
      price: [0, [Validators.required, Validators.min(0)]],
      unit: [0, [Validators.required, Validators.min(1)]],
      discount: [0, [Validators.min(0)]],
      categoryName: [''],
      description: [''],
      productImage: [''],
      expiredDateTime: [null]
    })

    this.productFilter = this.form.group({
      filterCategoryId:[0],
      filterDate:[null],
      searchId:[null]
    })
  }
 loadProducts(): void {
    this.productService.getAll().subscribe({    
      next:(products: Product[]) => {
       console.log('Products loaded from server:', products);
      this.products = products;
       this.filteredPrducts = [...products];
     
      },
      error: (err) => {
        console.error('Error loading products:', err);
      }
    });
  }

  loadCategories():void{
    this.categoryService.getCategories().subscribe({
      next:(categories: Category[])=>{
        console.log("Category loaded");
       this.categories = categories;
      }
    })
  }
  searchProduct():void{
    
    const Id = this.productFilter.get('searchId')?.value;
    
   if(Id===null || isNaN(Id)){
    
    this.loadProducts();
    return;
   }
   this.productService.getProduct(Id).subscribe({
    next:(product:Product)=>{
    
      this.filteredPrducts= product?[product]:[];
      
      this.modalMessage=`Product is found`;
      
    },
    error:()=>{
      
      this.filteredPrducts=[];
      this.modalMessage=`No product found`;
      
    }
   })
  }

  deleteProduct(id:number){
    this.productService.deleteProduct(id).subscribe({
      next:(res)=>{
        this.modalMessage='Product deleted';
         console.log(res.message);
         this.loadProducts();
        },
    error:(err)=>{
      console.error("Failed",err);
    }
    })
  }

  save(){
    this.productForm.markAllAsTouched();
     if (this.productForm.invalid) {
    

    const productNameControl = this.productForm.get('productName');

    if (productNameControl?.hasError('required')) {
      this.modalMessage = 'Product Name is required.';
      return;
    }

    if (productNameControl?.hasError('invalidName')) {
      this.modalMessage = productNameControl.errors?.['invalidName']; // Extracts your custom message
      return;
    }

    this.modalMessage = 'Please fix the errors before saving.';
    return;
  }


    const formValue:Product = {
      ...this.productForm.value
    }
    if(this.isEditMode){
  this.productService.editProduct(formValue.id,formValue).subscribe({
    next:()=>{
      
        this.modalMessage="Product is edited";
      this.loadProducts();
      this.resetForm();
    }
  })
    
    }
    else {
    this.productService.saveProduct(formValue).subscribe({
    next:(res)=>{
      
        this.modalMessage="Product is saved";
      console.log(res.data);
      this.loadProducts();
      this.resetForm();
    },
    error:(err)=>{
      console.log("Product cannot be saved");
    }
    })}
  }
   editproduct(product:Product){
    
    this.isEditMode=true;
   this.productForm.patchValue( {
    ...product
  })

  ;
  
   }
   resetForm(){
   
    this.isEditMode=false;
    this.productForm.reset({
      id:0,
      productName:'',
      price: 0,
      unit: 0,
      discount: 0,
      categoryName: '',
      description: '',
      productImage: '',
      expiredDateTime: null
    });
  }

  //   this.filterCategoryId,this.filterDate
  applyfilters():void{
   const categoryId = this.productFilter.get('filterCategoryId')?.value;
  const filterDate = this.productFilter.get('filterDate')?.value;

  this.productService.filteredProduct(categoryId, filterDate).subscribe({
    next:(product:Product[])=>{
        this.filteredPrducts=product;
      },
      error:(err)=>{
        console.error(err);
      }
    })
  }
   clearFilters():void{
   this.productFilter.reset({
    filterCategoryId: undefined,
    filterDate: null
  });
    this.filteredPrducts=[...this.products];
   }
   onProductSaved(response: any) {
  alert('Product saved successfully!');
  console.log('Saved product response:', response);
}
OnNameValidated(result:{valid:boolean,message?:string,data:string}){
  if(!result.valid){
    this.validationError = result.message || `Invalid product name`;
  }else{
    this.validationError='';
    this.productForm.patchValue({productName:result.data});
  }
}

closeModal(){
  this.modalMessage='';
}

  
  }
