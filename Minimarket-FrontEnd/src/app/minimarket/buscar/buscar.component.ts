import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar.component.html',
  styleUrl: './buscar.component.css'
})
export class BuscarComponent {
  datoBuscar: string = '';

  // Declara un evento de salida llamado 'EventoBuscar' que emite datos de tipo string
  @Output() EventoBuscar = new EventEmitter<string>();

  // Emite el valor actual de 'datoBuscar' al componente padre a través del evento 'EventoBuscar'
  buscar(): void {
    this.EventoBuscar.emit(this.datoBuscar);
  }

  limpiar():void{
    this.datoBuscar='';  
    this.buscar();
  }
}
