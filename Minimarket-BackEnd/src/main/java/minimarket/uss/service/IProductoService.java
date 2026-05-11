package minimarket.uss.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import minimarket.uss.entity.Producto;

public interface IProductoService {
	Producto Registrar(Producto producto);
	Producto actualizar(Producto producto);
	void eliminar(Integer codigo);
	Producto ListarPorId(Integer codigo);
	Page<Producto> listar(String searchQuery, Pageable pageable);
}
