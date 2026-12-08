package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
@Entity @Table(name="pedido_compra") @Getter @Setter @NoArgsConstructor
public class PedidoCompra { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;@ManyToOne @JoinColumn(name="fornecedor_id") public Fornecedor fornecedor;@ManyToOne @JoinColumn(name="usuario_id") public Usuario usuario; public String status="RASCUNHO";@Column(name="valor_total") public BigDecimal valorTotal;@Column(name="created_at",insertable=false,updatable=false) public OffsetDateTime createdAt; }
