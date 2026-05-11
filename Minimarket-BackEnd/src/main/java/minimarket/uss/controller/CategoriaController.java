package minimarket.uss.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import minimarket.uss.entity.Categoria;
import minimarket.uss.service.ICategoriaService;

@RestController
@RequestMapping("/categorias")
@CrossOrigin(origins ="http://localhost:4200/")
public class CategoriaController {
	
	@Autowired
	ICategoriaService service;
	
	@GetMapping
	public ResponseEntity<List<Categoria>> listar(){
		List<Categoria> obj =service.listar();
		return new ResponseEntity<List<Categoria>>(obj, HttpStatus.OK);
	}
	
	@PostMapping
	public ResponseEntity<Categoria> registrar(@RequestBody Categoria categoria){
		Categoria obj = service.Registrar(categoria);
		return new ResponseEntity<Categoria>(obj, HttpStatus.OK);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Categoria> actualiza(@RequestBody Categoria categoria){
		Categoria obj = service.actualizar(categoria);
		return new ResponseEntity<Categoria>(obj, HttpStatus.OK);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> eliminar(@PathVariable("id") Integer Id) throws Exception{
		Categoria obj = service.ListarPorId(Id);
		if(obj == null) {
			throw new Exception("No se encontró el ID");
		}
		service.eliminar(Id);
		return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Categoria> listarPorId(@PathVariable("id") Integer Id) throws Exception{
		Categoria obj = service.ListarPorId(Id);
		if(obj == null) {
			throw new Exception("No se encontró el ID");
		}
		return new ResponseEntity<Categoria>(obj, HttpStatus.OK);
	}
}
