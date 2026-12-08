package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="estoque_movimentacao") @Getter @Setter @NoArgsConstructor
public class EstoqueMovimentacao { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne @JoinColumn(name="ingrediente_id") public Ingrediente ingrediente; public String tipo,motivo; public BigDecimal quantidade; @ManyToOne @JoinColumn(name="pedido_id") public Pedido pedido; @ManyToOne @JoinColumn(name="pedido_compra_id") public PedidoCompra compra; @ManyToOne @JoinColumn(name="usuario_id") public Usuario usuario;public String lote;public java.time.LocalDate validade;@Column(name="custo_unitario") public BigDecimal custoUnitario;@Column(name="created_at",insertable=false,updatable=false) public java.time.OffsetDateTime createdAt; }
