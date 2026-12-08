package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.PedidoCompraItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface PedidoCompraItemRepository extends JpaRepository<PedidoCompraItem,Long> { List<PedidoCompraItem> findByCompraId(Long id); }
