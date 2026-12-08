package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.Ingrediente;
import org.springframework.data.jpa.repository.JpaRepository;
public interface IngredienteRepository extends JpaRepository<Ingrediente,Long> {
 @org.springframework.data.jpa.repository.Query("select i from Ingrediente i where i.saldo < i.estoqueMinimo and i.status = 'ATIVO'") org.springframework.data.domain.Page<Ingrediente> findAlerts(org.springframework.data.domain.Pageable page);
 @org.springframework.data.jpa.repository.Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE) @org.springframework.data.jpa.repository.Query("select i from Ingrediente i where i.id = :id") java.util.Optional<Ingrediente> lockById(@org.springframework.data.repository.query.Param("id") Long id);
}
