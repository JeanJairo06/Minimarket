package minimarket.uss.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import minimarket.uss.entity.Cliente;
import minimarket.uss.service.IClienteService;

@RestController
@RequestMapping("/clientes")
@CrossOrigin(origins ="http://localhost:4200/")
public class ClienteController {

	@Autowired
	private IClienteService service;
	
	@GetMapping
    public ResponseEntity<Page<Cliente>> listar(
            @RequestParam Optional<String> search,
            @RequestParam Optional<Integer> page,
            @RequestParam Optional<Integer> size) {

        Pageable pageable = PageRequest.of(page.orElse(0), size.orElse(5));
        Page<Cliente> cliente = service.listar(search.orElse(""), pageable);
        return new ResponseEntity<>(cliente, HttpStatus.OK);
    }
	
	@PostMapping
	public ResponseEntity<Cliente> registrar(@RequestBody Cliente cliente){
		Cliente obj = service.Registrar(cliente);
		return new ResponseEntity<Cliente>(obj, HttpStatus.OK);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Cliente> actualiza(@RequestBody Cliente cliente){
		Cliente obj = service.actualizar(cliente);
		return new ResponseEntity<Cliente>(obj, HttpStatus.OK);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> eliminar(@PathVariable("id") Integer Id) throws Exception{
		Cliente obj = service.ListarPorId(Id);
		if(obj == null) {
			throw new Exception("No se encontró el ID");
		}
		service.eliminar(Id);
		return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Cliente> listarPorId(@PathVariable("id") Integer Id) throws Exception{
		Cliente obj = service.ListarPorId(Id);
		if(obj == null) {
			throw new Exception("No se encontró el ID");
		}
		return new ResponseEntity<Cliente>(obj, HttpStatus.OK);
	}
	
}
