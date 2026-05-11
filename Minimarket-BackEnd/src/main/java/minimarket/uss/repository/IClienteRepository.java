package minimarket.uss.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import minimarket.uss.entity.Cliente;

@Repository
public interface IClienteRepository extends JpaRepository<Cliente, Integer>{
	Page<Cliente> findByNombreContainingIgnoreCase(String nombre, Pageable pageable);
}
