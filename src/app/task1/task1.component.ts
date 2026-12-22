import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-task1',
  templateUrl: './task1.component.html',
  styleUrls: ['./task1.component.css']
})
export class Task1Component implements OnInit{


  products:Product[]=[];
  displayedProducts:Product[]=[];
  searchTerm='';
  sortBy='';


  constructor(private http:HttpClient){}

  ngOnInit(): void {
    this.http.get<Product[]>(environment.apiUrl).subscribe(data=>{
      this.products=data;
      this.displayedProducts=[...data];
    })
  }


updateList(){
  const query = this.searchTerm.trim().toLowerCase();

  this.displayedProducts=this.products.filter(p=> 
    p.title.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  )
.sort((a,b) => {
  if(this.sortBy === 'lowToHigh') return a.price - b.price;
  if(this.sortBy === 'highToLow') return b.price - a.price;
  return 0;
})

console.log('sortBy:',this.sortBy)
}











  

}
