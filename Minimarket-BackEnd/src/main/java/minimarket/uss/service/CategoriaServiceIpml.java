package minimarket.uss.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import minimarket.uss.entity.Categoria;
import minimarket.uss.repository.ICategoriaRepository;

@Service
public class CategoriaServiceIpml implements ICategoriaService{

	@Autowired
	ICategoriaRepository CatRepository;
	
	@Override
	public List<Categoria> listar() {
		return CatRepository.findAll();
	}

	@Override
	public Categoria Registrar(Categoria categoria) {
		return CatRepository.save(categoria);
	}

	@Override
	public Categoria actualizar(Categoria categoria) {
		return CatRepository.save(categoria);
	}

	@Override
	public void eliminar(Integer codigo) {
		CatRepository.deleteById(codigo);
	}

	@Override
	public Categoria ListarPorId(Integer codigo) {
		return CatRepository.findById(codigo).orElse(null);
	}



}
