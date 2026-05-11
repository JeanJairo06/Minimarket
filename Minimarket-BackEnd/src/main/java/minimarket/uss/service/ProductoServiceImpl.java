package minimarket.uss.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import minimarket.uss.entity.Producto;
import minimarket.uss.repository.IProductoRepository;

@Service
public class ProductoServiceImpl implements IProductoService{

	@Autowired
	IProductoRepository ProRepository;

	@Override
	public Producto Registrar(Producto producto) {
		return ProRepository.save(producto);
	}

	@Override
	public Producto actualizar(Producto producto) {
		return ProRepository.save(producto);
	}

	@Override
	public void eliminar(Integer codigo) {
		ProRepository.deleteById(codigo);
	}

	@Override
	public Producto ListarPorId(Integer codigo) {
		return ProRepository.findById(codigo).orElse(null);
	}
	
	@Override
    public Page<Producto> listar(String search, Pageable pageable) {
        return ProRepository.findByNombreContainingIgnoreCase(search, pageable);
    }
	
}
