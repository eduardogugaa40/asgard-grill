package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="pedido_item") @Getter @Setter @NoArgsConstructor
public class PedidoItem { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne @JoinColumn(name="pedido_id") public Pedido pedido; @ManyToOne @JoinColumn(name="prato_id") public Prato prato; public Integer quantidade; @Column(name="preco_unitario") public BigDecimal precoUnitario; public String observacoes; }
