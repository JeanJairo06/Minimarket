package minimarket.uss.service;

import java.util.List;

import minimarket.uss.entity.Categoria;

public interface ICategoriaService {
	List<Categoria> listar();
	Categoria Registrar(Categoria categoria);
	Categoria actualizar(Categoria categoria);
	void eliminar(Integer codigo);
	Categoria ListarPorId(Integer codigo);
}
