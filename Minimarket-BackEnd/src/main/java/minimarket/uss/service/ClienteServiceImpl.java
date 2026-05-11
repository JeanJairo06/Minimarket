package minimarket.uss.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import minimarket.uss.entity.Cliente;
import minimarket.uss.repository.IClienteRepository;

@Service
public class ClienteServiceImpl implements IClienteService{

	@Autowired
	IClienteRepository cliRepository;
	
	@Override
	public Cliente Registrar(Cliente cliente) {
		return cliRepository.save(cliente);
	}

	@Override
	public Cliente actualizar(Cliente cliente) {
		return cliRepository.save(cliente);
	}

	@Override
	public void eliminar(Integer codigo) {
		cliRepository.deleteById(codigo);
	}

	@Override
	public Cliente ListarPorId(Integer codigo) {
		return cliRepository.findById(codigo).orElse(null);
	}

	@Override
	public Page<Cliente> listar(String searchQuery, Pageable pageable) {
		return cliRepository.findByNombreContainingIgnoreCase(searchQuery, pageable);
	}

}
