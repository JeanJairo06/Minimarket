package minimarket.uss.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="categoria")
public class Categoria {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer idCtg;
	
	@Column(name="nombre", length=50, nullable=false)
	private String nombre;

	public Integer getIdCtg() {
		return idCtg;
	}

	public void setIdCtg(Integer idCtg) {
		this.idCtg = idCtg;
	}

	public String getNombre() {
		return nombre;
	}

	public void setNombre(String nombre) {
		this.nombre = nombre;
	}
	
	
}
