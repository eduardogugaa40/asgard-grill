package br.com.asgard.comanda.service;
import br.com.asgard.comanda.dto.DashboardDto.*;
import br.com.asgard.comanda.repository.*;
import java.math.*;
import java.util.*;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
@Service
public class DashboardService {
 private final PedidoRepository pedidos;private final PratoRepository pratos;private final AdminService admin;private final IngredienteRepository ingredientes;
 public DashboardService(PedidoRepository p,PratoRepository pr,AdminService a,IngredienteRepository i){pedidos=p;pratos=pr;admin=a;ingredientes=i;}
 public Summary summary(){Object[] raw=pedidos.todayTotals();Object[] row=raw.length==1&&raw[0] instanceof Object[]?(Object[])raw[0]:raw;long count=((Number)row[0]).longValue();BigDecimal total=new BigDecimal(row[1].toString());BigDecimal ticket=count==0?BigDecimal.ZERO:total.divide(BigDecimal.valueOf(count),2,RoundingMode.HALF_UP);List<BigDecimal> costs=pratos.findByStatus("ATIVO",PageRequest.of(0,1000)).stream().map(p->admin.custo(p.id).foodCost()).toList();BigDecimal average=costs.isEmpty()?BigDecimal.ZERO:costs.stream().reduce(BigDecimal.ZERO,BigDecimal::add).divide(BigDecimal.valueOf(costs.size()),2,RoundingMode.HALF_UP);return new Summary(count,total,ticket,average,ingredientes.findAlerts(PageRequest.of(0,1)).getTotalElements());}
 public List<TopDish> top(){return pedidos.topDishes().stream().map(r->new TopDish(((Number)r[0]).longValue(),r[1].toString(),((Number)r[2]).longValue())).toList();}
 public List<DailySale> sales(){return pedidos.salesByDay().stream().map(r->new DailySale(r[0].toString(),new BigDecimal(r[1].toString()))).toList();}
}
