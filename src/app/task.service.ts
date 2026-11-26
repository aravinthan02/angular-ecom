import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl ='https://fakestoreapi.com/products'

  constructor(private http:HttpClient) { }

  getUsers():Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl)
  }
}
