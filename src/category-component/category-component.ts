import { Component ,inject,OnInit} from '@angular/core';
import { Category, CategoryService } from '../app/Service/category-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-category-component',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './category-component.html',
  styleUrl: './category-component.css'
})
export class CategoryComponent implements OnInit {
  categories: Category[]=[];

  private categoryService = inject(CategoryService);

ngOnInit(): void {
  this.loadcategory();
}
  loadcategory(){
    this.categoryService.getCategories().subscribe({
      next:(categories: Category[])=>{
         console.log("Category loaded");
         this.categories=categories;
        }
    })
  }
}
