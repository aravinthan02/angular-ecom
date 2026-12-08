import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from './models/product';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
constructor( private http:HttpClient){

}

  getProducts(){
    return this.http.get<Product[]>('/assets/products.json' )
  }
}
 