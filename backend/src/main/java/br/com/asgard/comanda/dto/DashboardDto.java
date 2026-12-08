package br.com.asgard.comanda.dto;
import java.math.BigDecimal;
import java.util.List;
public class DashboardDto {
 public record Summary(long pedidos,BigDecimal faturamento,BigDecimal ticketMedio,BigDecimal foodCostMedio,long alertasEstoque){}
 public record TopDish(Long pratoId,String nome,long quantidade){}
 public record DailySale(String dia,BigDecimal faturamento){}
}
