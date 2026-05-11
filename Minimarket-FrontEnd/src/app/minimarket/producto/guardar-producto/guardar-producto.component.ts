import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../../modelos/producto';
import { Categoria } from '../../../modelos/categoria';
import { ProductoService } from '../../../service/producto.service';
import { CategoriaService } from '../../../service/categoria.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-guardar-producto',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './guardar-producto.component.html',
  styleUrl: './guardar-producto.component.css'
})
export class GuardarProductoComponent {

  producto: Producto = new Producto(); 
  categorias!: Categoria[];
  actualizar: boolean = false;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private router:Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.categoriaService.getCategorias().subscribe(data => {
      this.categorias = data;
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.actualizar = true;
      this.productoService.getProductoById(+id).subscribe((data) => {
        this.producto = data;
      });
    }
  }

  onSubmit(): void {
    if (this.actualizar) {
      // Actualiza producto
      this.productoService.updateProduct(this.producto.idPro, this.producto).subscribe(
        (response) => {
          console.log('Producto actualizado:', response);
          this.router.navigate(['/producto']);
        },
        (error) => console.error('Error al actualizar el producto:', error)
      );
    } else {
      // Crea producto
      this.productoService.createProduct(this.producto).subscribe(
        (response) => {
          console.log('Producto creado:', response);
          this.router.navigate(['/producto']);
        },
        (error) => console.error('Error al crear el producto:', error)
      );
    }
  }

  onReturn(){
    this.router.navigate(['/producto']);
  }
}
