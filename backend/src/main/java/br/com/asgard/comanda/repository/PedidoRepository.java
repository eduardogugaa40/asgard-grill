package br.com.asgard.comanda.repository;
import br.com.asgard.comanda.model.Pedido;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface PedidoRepository extends JpaRepository<Pedido,Long> {
 Page<Pedido> findByClienteId(Long id,Pageable page);
 @org.springframework.data.jpa.repository.Query(value="select count(*),coalesce(sum(valor_total),0) from pedido where created_at >= CURRENT_DATE and created_at < CURRENT_DATE + INTERVAL '1 day' and status <> 'CANCELADO'",nativeQuery=true) Object[] todayTotals();
 @org.springframework.data.jpa.repository.Query(value="select p.id,p.nome,coalesce(sum(pi.quantidade),0) as qtd from pedido_item pi join pedido o on o.id=pi.pedido_id join prato p on p.id=pi.prato_id where o.status <> 'CANCELADO' and o.created_at >= CURRENT_DATE - INTERVAL '30 days' group by p.id,p.nome order by qtd desc limit 5",nativeQuery=true) java.util.List<Object[]> topDishes();
 @org.springframework.data.jpa.repository.Query(value="select cast(created_at as date) as dia,coalesce(sum(valor_total),0) from pedido where status <> 'CANCELADO' and created_at >= CURRENT_DATE - INTERVAL '30 days' group by dia order by dia",nativeQuery=true) java.util.List<Object[]> salesByDay();
}
