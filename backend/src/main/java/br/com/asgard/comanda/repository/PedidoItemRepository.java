package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.PedidoItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface PedidoItemRepository extends JpaRepository<PedidoItem,Long> { List<PedidoItem> findByPedidoId(Long id); }
