package minimarket.uss.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import minimarket.uss.entity.Producto;

@Repository
public interface IProductoRepository extends JpaRepository<Producto, Integer>{
	Page<Producto> findByNombreContainingIgnoreCase(String nombre, Pageable pageable);
}
