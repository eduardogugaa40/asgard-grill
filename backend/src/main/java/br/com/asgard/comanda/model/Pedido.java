package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
@Entity @Getter @Setter @NoArgsConstructor
public class Pedido { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne @JoinColumn(name="cliente_id") public Usuario cliente; public String status="RECEBIDO"; @Column(name="valor_total") public BigDecimal valorTotal; @Column(name="endereco_entrega") public String enderecoEntrega; @Column(name="motivo_cancelamento") public String motivoCancelamento; @Column(name="created_at",insertable=false,updatable=false) public OffsetDateTime createdAt; @Column(name="updated_at") public OffsetDateTime updatedAt; }
