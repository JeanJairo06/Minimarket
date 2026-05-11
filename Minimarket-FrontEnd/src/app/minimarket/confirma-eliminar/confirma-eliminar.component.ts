import { AfterViewInit, Component, EventEmitter, Input, Output } from '@angular/core';
import * as bootstrap from 'bootstrap';



@Component({
  selector: 'app-confirma-eliminar',
  standalone: true,
  imports: [],
  templateUrl: './confirma-eliminar.component.html',
  styleUrl: './confirma-eliminar.component.css'
})
export class ConfirmaEliminarComponent implements AfterViewInit{
  
  //Recibe los datos del componente padre, para ser mostrados en el modal
  @Input() idRegistroEliminar: number | null = null;
  @Input() nombreRegistroEliminar: string | null = null;
  //Emite un evento hacia el componente padre enviando el Id de eliminación
  @Output() confirmarEliminacion = new EventEmitter<number>();

  //Almacena una instancia del componente modal de bootstrap
  modalInstance: bootstrap.Modal | null = null;

  //Este es metodo de ciclo de vida en Angular que se ejecuta después de que la vista del componente ha sido completamente inicializada
  ngAfterViewInit() {
    const modalElement = document.getElementById('myModal');
    if (modalElement) {
      this.modalInstance = new bootstrap.Modal(modalElement);
    }
  }

  showModal() {
    //Muestra detalles sobre el producto que se va a eliminar (como su nombre e ID) y, 
    //si la instancia del modal está disponible, lo presenta al usuario.
    console.log('Nombre del producto a eliminar:', this.nombreRegistroEliminar);
    console.log('ID del producto a eliminar:', this.idRegistroEliminar);
    if (this.modalInstance) {
      this.modalInstance.show();
    }
  }

  //Este método se llama cuando deseas cerrar el modal de confirmación sin realizar ninguna acción
  hideModal() {
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
  }

  //Confirmar la eliminación de un producto
  onAccept() {
    if (this.idRegistroEliminar !== null) {
      this.confirmarEliminacion.emit(this.idRegistroEliminar);
      this.hideModal();
    }
  }
}
