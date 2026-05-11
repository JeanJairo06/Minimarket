package minimarket.uss.controller;

import java.net.URI;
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
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import minimarket.uss.entity.Producto;
import minimarket.uss.service.IProductoService;

@RestController
@RequestMapping("/productos")
@CrossOrigin(origins ="http://localhost:4200/")
public class ProductoController {
	
	@Autowired
	private IProductoService service;

    @GetMapping
    public ResponseEntity<Page<Producto>> listar(
            @RequestParam Optional<String> search,
            @RequestParam Optional<Integer> page,
            @RequestParam Optional<Integer> size) {

        Pageable pageable = PageRequest.of(page.orElse(0), size.orElse(5));
        Page<Producto> productos = service.listar(search.orElse(""), pageable);
        return new ResponseEntity<>(productos, HttpStatus.OK);
    }
	
	@PostMapping
	public ResponseEntity<Void> registrar(@RequestBody Producto producto){
		Producto obj = service.Registrar(producto);
		URI uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(obj.getIdPro()).toUri();
		return ResponseEntity.created(uri).build();
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Producto> actualiza(@RequestBody Producto producto){
		Producto obj = service.actualizar(producto);
		return new ResponseEntity<Producto>(obj, HttpStatus.OK);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> eliminar(@PathVariable("id") Integer Id) throws Exception{
		Producto obj = service.ListarPorId(Id);
		if(obj == null) {
			throw new Exception("No se encontró el ID");
		}
		service.eliminar(Id);
		return new ResponseEntity<Void>(HttpStatus.NO_CONTENT);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Producto> listarPorId(@PathVariable("id") Integer Id) throws Exception{
		Producto obj = service.ListarPorId(Id);
		if(obj == null) {
			throw new Exception("No se encontró el ID");
		}
		return new ResponseEntity<Producto>(obj, HttpStatus.OK);
	}
	
}

