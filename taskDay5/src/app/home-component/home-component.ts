import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {

  constructor(private router:Router){}
  goToProducts (){
    this.router.navigate(['/products']);
  }
  goToCategories(){
    this.router.navigate(['/categories'])
  }
}
