import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../modelos/categoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private apiUrl = 'http://localhost:8080/categorias';

  constructor(private http: HttpClient) { }
  
  getCategorias(): Observable< any>{
    return this.http.get<any>(this.apiUrl);
  }
  
  deleteCategorias(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }

  updatecategorias(id: number, value: any): Observable<Object> {
    return this.http.put(`${this.apiUrl}/${id}`, value);
  }

  getCategoriaById(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.apiUrl}/${id}`);
  }
}

/*
{
    "nombre": "Chocolate",
    "descripcion": "Chocolate 100% cacao",
    "precio": 2.50,
    "stock": 30,
    "categoria":{
        "idCtg": 1
    }
}
*/
