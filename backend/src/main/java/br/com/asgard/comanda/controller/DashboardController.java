package br.com.asgard.comanda.controller;
import br.com.asgard.comanda.dto.DashboardDto.*;
import br.com.asgard.comanda.service.DashboardService;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/admin/dashboard") @PreAuthorize("hasAnyRole('ADMIN','GERENTE')")
public class DashboardController {
 private final DashboardService s;public DashboardController(DashboardService s){this.s=s;}
 @GetMapping("/resumo") public Summary resumo(){return s.summary();}
 @GetMapping("/top-pratos") public List<TopDish> top(){return s.top();}
 @GetMapping("/vendas") public List<DailySale> vendas(){return s.sales();}
}
