import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "../navbar-component/navbar-component";
import { LoaderComponent } from '../loader-component/loader-component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent,LoaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Product_Management_with_CleanArchitecture');
}
