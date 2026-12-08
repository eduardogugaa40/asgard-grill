package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="pedido_compra_item") @Getter @Setter @NoArgsConstructor
public class PedidoCompraItem { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;@ManyToOne @JoinColumn(name="pedido_compra_id") public PedidoCompra compra;@ManyToOne @JoinColumn(name="ingrediente_id") public Ingrediente ingrediente;public BigDecimal quantidade;@Column(name="preco_unitario") public BigDecimal precoUnitario;public BigDecimal subtotal; }
