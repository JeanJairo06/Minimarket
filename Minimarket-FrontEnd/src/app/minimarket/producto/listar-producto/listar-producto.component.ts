import { Component, OnInit, ViewChild } from '@angular/core';
import { Producto } from '../../../modelos/producto';
import { Categoria } from '../../../modelos/categoria';
import { ProductoService } from '../../../service/producto.service';
import { Router } from '@angular/router';
import { CategoriaService } from '../../../service/categoria.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BuscarComponent } from '../../buscar/buscar.component';
import { ConfirmaEliminarComponent } from '../../confirma-eliminar/confirma-eliminar.component';

@Component({
  selector: 'app-listar-producto',
  standalone: true,
  imports: [CommonModule, FormsModule, BuscarComponent, ConfirmaEliminarComponent],
  templateUrl: './listar-producto.component.html',
  styleUrl: './listar-producto.component.css'
})
export class ListarProductoComponent implements OnInit{
  producto: Producto[] = [];
  categorias: Categoria[]=[];
  idProductoEliminar: number | null = null;
  nombreProductoEliminar: string | null = null;;
  datoBuscar: string = '';

  productosMostrados: Producto[] = [];
  elementosPorPg: number = 5;
  pgActual: number = 1;
  totalPg: number = 1;

  @ViewChild(ConfirmaEliminarComponent) confirmaEliminarComponent: ConfirmaEliminarComponent | undefined;

  constructor(
    private productoService: ProductoService,
    private router:Router,
    private categoriaService: CategoriaService
  ) { }

  ngOnInit(): void {
    this.cargarCategorias();
    this.CargarProductos();
  }

  CargarProductos(): void {
    this.productoService.getProductos(this.datoBuscar, this.pgActual - 1, this.elementosPorPg)
    .subscribe(data => {
        this.producto = data.content;
        this.totalPg = data.totalPages;
        console.log('Productos cargados:', this.producto);
        console.log('Total de páginas:', this.totalPg);
        this.paginarProductos();
    });
  }

  cargarCategorias(){
    this.categoriaService.getCategorias().subscribe((categorias)=>{
      this.categorias=categorias;
    }
    );
  }

  paginarProductos(): void {
    this.productosMostrados = this.producto;
  }

  buscar(term: string): void {
    this.datoBuscar = term;
    this.pgActual = 1;
    this.CargarProductos();
  }
  
  eliminar(id: number, nombre: string) {
    console.log('ID:', id, 'Nombre:', nombre); // Verifica valores
    this.idProductoEliminar = id;
    this.nombreProductoEliminar = nombre;
    
    if (this.confirmaEliminarComponent) {
      this.confirmaEliminarComponent.showModal(); 
    }
  }

  confirmarEliminacion(id: number) {
    this.productoService.deleteProduct(id).subscribe(
      (response) => {
        console.log('Producto eliminado:', response);
        this.producto = this.producto.filter((p) => p.idPro !== id);
        this.CargarProductos();
      },
      (error) => console.error('Error al eliminar el producto:', error)
    );
  }

  editar(id: number){
    this.router.navigate(['actualizarProductos', id]);
  }

  irAPagina(page: number): void {
    if (page >= 1 && page <= this.totalPg) {
      this.pgActual = page;
      this.CargarProductos();
    }
  }
  PagAnterior(): void {
    if (this.pgActual > 1) {
      this.pgActual--;
      this.CargarProductos();
    }
}
  PagSiguiente(): void {
    if (this.pgActual < this.totalPg) {
      this.pgActual++;
      this.CargarProductos();
    }
  }

  CambiarCantElementos(event: any): void {
    this.elementosPorPg = +event.target.value;
    this.pgActual = 1;
    this.CargarProductos();
  }
}

/*
{
    "nombre": "Chocolate",
    "descripcion": "Chocolate 100% cacao",
    "precio": "2.50",
    "stock": "30",
    "categoria": "1"
}
*/ 
