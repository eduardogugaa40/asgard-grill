package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.FichaTecnicaItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface FichaTecnicaItemRepository extends JpaRepository<FichaTecnicaItem,Long> { List<FichaTecnicaItem> findByPratoId(Long id); }
