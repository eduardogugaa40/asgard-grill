package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.PrecoHistorico;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface PrecoHistoricoRepository extends JpaRepository<PrecoHistorico,Long> { List<PrecoHistorico> findByIngredienteIdOrderByCreatedAtDesc(Long id); }
