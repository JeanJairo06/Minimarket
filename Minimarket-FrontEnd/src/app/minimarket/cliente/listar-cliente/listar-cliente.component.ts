import { Component, OnInit, ViewChild } from '@angular/core';
import { Cliente } from '../../../modelos/cliente';
import { ClienteService } from '../../../service/cliente.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BuscarComponent } from '../../buscar/buscar.component';
import { ConfirmaEliminarComponent } from '../../confirma-eliminar/confirma-eliminar.component';

@Component({
  selector: 'app-listar-cliente',
  standalone: true,
  imports: [CommonModule, FormsModule, BuscarComponent, ConfirmaEliminarComponent],
  templateUrl: './listar-cliente.component.html',
  styleUrl: './listar-cliente.component.css'
})
export class ListarClienteComponent implements OnInit{
  //Deginimos las variables
  cliente: Cliente[] =[];
  idClienteEliminar: number | null = null;
  nombreClienteEliminar: string | null = null;;
  datoBuscar: string = '';

  clientesMostrados: Cliente[] = [];
  elementosPorPg: number = 5;
  pgActual: number = 1;
  totalPg: number = 1;

  //Este decorador permite acceder a una instancia de un componente hijo en el código del componente padre.
  @ViewChild(ConfirmaEliminarComponent) confirmaEliminarComponent: ConfirmaEliminarComponent | undefined;

  constructor(
    private clienteService: ClienteService,
    private router:Router,
  ) { }

  ngOnInit(): void {
    this.CargarClientes();
  }


  CargarClientes(): void {
    // Llama al servicio clienteService para obtener la lista de clientes
    // Se pasan parámetros de búsqueda, página actual y cantidad de elementos por página
    this.clienteService.getClientes(this.datoBuscar, this.pgActual - 1, this.elementosPorPg)
    .subscribe(data => {
      // Asigna los datos obtenidos a la variable cliente, donde 'content' es la lista de clientes en la página actual
        this.cliente = data.content;
        // Asigna el total de páginas a la variable totalPg para gestionar la paginación
        this.totalPg = data.totalPages;
        // Llama a la función paginarClientes para actualizar la vista de los clientes paginados
        this.paginarClientes();
    });
  }

  paginarClientes(): void {
    // Asigna el listado de clientes obtenidos a la variable clientesMostrados
    // Esto hace que los clientes de la página actual sean visibles en la interfaz de usuario
    this.clientesMostrados = this.cliente;
  }

  buscar(term: string): void {
    // Asigna el término de búsqueda proporcionado (term) a la variable datoBuscar
    this.datoBuscar = term;
    // Reinicia la página actual a 1 para empezar desde la primera página en la búsqueda
    this.pgActual = 1;
    // Llama a CargarClientes para realizar la búsqueda con el término actualizado
    this.CargarClientes();
  }
  
  eliminar(id: number, nombre: string) {
    console.log('ID:', id, 'Nombre:', nombre); // Verifica valores
    // Asigna el ID y el nombre del cliente seleccionado a las variables correspondientes
    this.idClienteEliminar = id;
    this.nombreClienteEliminar = nombre;
    // Si el componente confirmaEliminarComponent está disponible, llama a su método showModal para mostrar el modal de confirmación
    if (this.confirmaEliminarComponent) {
      this.confirmaEliminarComponent.showModal(); 
    }
  }

  confirmarEliminacion(id: number) {
    // Llama al servicio clienteService para eliminar el cliente con el ID proporcionado
    this.clienteService.deleteClient(id).subscribe(
      (response) => {
        console.log('cliente eliminado:', response);
        // Filtra el array cliente para eliminar el cliente localmente en la interfaz
        // Esto asegura que el cliente eliminado no se muestre sin necesidad de recargar la lista completa
        this.cliente = this.cliente.filter((c) => c.idCli !== id);
        // Vuelve a cargar la lista de clientes para reflejar la eliminación en el sistema y la interfaz
        this.CargarClientes();
      },
      (error) => console.error('Error al eliminar el cliente:', error)
    );
  }

  editar(id: number){
    this.router.navigate(['actualizarCliente', id]);
  }

  irAPagina(page: number): void {
    // Verifica que el número de página esté dentro del rango permitido
    if (page >= 1 && page <= this.totalPg) {
      // Asigna la página seleccionada a la variable pgActual
      this.pgActual = page;
      // Llama a CargarClientes para cargar los datos correspondientes a la página seleccionada
      this.CargarClientes();
    }
  }

  CambiarCantElementos(event: any): void {
    // Actualiza la cantidad de elementos por página con el valor seleccionado en el selector
    this.elementosPorPg = +event.target.value;
    // Reinicia la página actual a 1 para comenzar desde el inicio con la nueva cantidad de elementos por página
    this.pgActual = 1;
    // Llama a CargarClientes para actualizar la lista con la nueva configuración de elementos por página
    this.CargarClientes();
  }
}
