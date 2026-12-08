package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CategoriaRepository extends JpaRepository<Categoria,Long> {}
