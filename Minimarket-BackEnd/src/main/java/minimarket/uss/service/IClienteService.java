package minimarket.uss.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import minimarket.uss.entity.Cliente;

public interface IClienteService {
	Cliente Registrar(Cliente cliente);
	Cliente actualizar(Cliente cliente);
	void eliminar(Integer codigo);
	Cliente ListarPorId(Integer codigo);
	Page<Cliente> listar(String searchQuery, Pageable pageable);
}
