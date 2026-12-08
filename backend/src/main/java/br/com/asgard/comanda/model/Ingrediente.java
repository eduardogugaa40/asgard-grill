package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Getter @Setter @NoArgsConstructor
public class Ingrediente { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; public String nome,sku; @Column(name="unidade_padrao") public String unidadePadrao; @Column(name="estoque_minimo") public BigDecimal estoqueMinimo; @Column(name="custo_unitario") public BigDecimal custoUnitario; public BigDecimal saldo; public String status="ATIVO"; }
