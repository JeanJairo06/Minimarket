import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Cliente } from '../modelos/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  clienteActualizar = new Subject<Cliente[]>();
  private apiUrl = 'http://localhost:8080/clientes';
  
  constructor(private http: HttpClient) { }
  
  createClient(cliente: Object): Observable<Object> {
    return this.http.post(`${this.apiUrl}`, cliente);
  }
  
  deleteClient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateClient(id: number, value: any): Observable<Object> {
    return this.http.put(`${this.apiUrl}/${id}`, value);
  }
  editar(cliente: Cliente): Observable<Object>{
    return this.http.put(this.apiUrl, cliente)
  }

  getClientById(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
  }

  getClientes(search: string = '', page: number = 0, size: number = 5): Observable<any> {
    let params = new HttpParams()
      .set('search', search)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<any>(this.apiUrl, { params });
  }
}
