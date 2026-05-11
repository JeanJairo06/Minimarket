import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../../../service/cliente.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Cliente } from '../../../modelos/cliente';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-guardar-cliente',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './guardar-cliente.component.html',
  styleUrl: './guardar-cliente.component.css'
})
export class GuardarClienteComponent implements OnInit{
  //Inicializar variables
  cliente: Cliente = new Cliente(); 
  actualizar: boolean = false;

  //Inyección  del service a traves del constructor
  constructor(
    private clienteService: ClienteService,
    private router:Router,
    private route: ActivatedRoute
  ) {}

  //Se ejecuta la función cada ves que se carga este componente
  ngOnInit(): void {
    // Obtiene el parámetro 'id' de la ruta actual
    const id = this.route.snapshot.paramMap.get('id');
    // Si el parámetro 'id' existe, se procede a cargar los datos
    if (id) {
      // Se establece que se va a realizar una actualización
      this.actualizar = true; 
      // Llama al servicio para obtener los datos del cliente usando el 'id' y se suscribe a la respuesta
      this.clienteService.getClientById(+id).subscribe((data) => {
        // Asigna los datos recibidos a la propiedad 'cliente'
        this.cliente = data;
      });
    }
  }

  //Se ejecuta despues de enviar el formulario
  onSubmit(): void {
    // Verifica si estamos en modo de actualización
    if (this.actualizar) {
      // Actualiza producto
      //Nos suscribimos al metodo updateClient del service
      this.clienteService.updateClient(this.cliente.idCli, this.cliente).subscribe(
        (response) => {
          console.log('cliente actualizado:', response);
          this.router.navigate(['/cliente']);// Redirige al componente que lista los clientes
        },
        (error) => console.error('Error al actualizar el cliente:', error)
      );

      //si estamos en modo de crear nuevo usuario
    } else {
      // Crea producto
      this.clienteService.createClient(this.cliente).subscribe(
        (response) => {
          console.log('Cliente registrado:', response);
          this.router.navigate(['/cliente']);// Redirige al componente que lista los clientes
        },
        (error) => console.error('Error al registrar el cliente:', error)
      );
    }
  }

  // Redirige al componente que lista los clientes
  onReturn(){
    this.router.navigate(['/cliente']);
  }

}
