import { provideRouter, Routes } from '@angular/router';
import { ListarProductoComponent } from './minimarket/producto/listar-producto/listar-producto.component';
import { GuardarProductoComponent } from './minimarket/producto/guardar-producto/guardar-producto.component';
import { ListarClienteComponent } from './minimarket/cliente/listar-cliente/listar-cliente.component';
import { GuardarClienteComponent } from './minimarket/cliente/guardar-cliente/guardar-cliente.component';

export const routes: Routes = [
    { path: '', redirectTo: 'producto', pathMatch: 'full' },
    { path: 'producto', component: ListarProductoComponent },
    { path: 'registrarProducto', component: GuardarProductoComponent },
    { path: 'actualizarProductos/:id', component: GuardarProductoComponent },
    { path: 'cliente', component: ListarClienteComponent },
    { path: 'registrarCliente', component: GuardarClienteComponent },
    { path: 'actualizarCliente/:id', component: GuardarClienteComponent },
];

export const appRoutingProviders = [
    provideRouter(routes)
];