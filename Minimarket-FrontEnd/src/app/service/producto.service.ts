import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Producto } from '../modelos/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  productoActualizar = new Subject<Producto[]>();
  private apiUrl = 'http://localhost:8080/productos';
  
  constructor(private http: HttpClient) { }

  createProduct(producto: Object): Observable<Object> {
    return this.http.post(`${this.apiUrl}`, producto);
  }
  
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateProduct(id: number, value: any): Observable<Object> {
    return this.http.put(`${this.apiUrl}/${id}`, value);
  }
  editar(producto: Producto): Observable<Object>{
    return this.http.put(this.apiUrl, producto)
  }

  getProductoById(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);
  }

  getProductos(search: string = '', page: number = 0, size: number = 5): Observable<any> {
    let params = new HttpParams()
      .set('search', search)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<any>(this.apiUrl, { params });
  }
}
