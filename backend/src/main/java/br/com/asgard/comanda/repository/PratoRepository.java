package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.Prato;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface PratoRepository extends JpaRepository<Prato,Long> { Page<Prato> findByStatus(String status,Pageable page); Page<Prato> findByStatusAndCategoriaId(String status,Long categoriaId,Pageable page); }
