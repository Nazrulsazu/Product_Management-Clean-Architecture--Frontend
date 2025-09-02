import { Component,inject } from '@angular/core';
import { LoaderService } from '../app/Service/loader-service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-loader-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader-component.html',
  styleUrl: './loader-component.css'
})
export class LoaderComponent {

private loaderService= inject (LoaderService);

loading$=this.loaderService.loading$;

}
