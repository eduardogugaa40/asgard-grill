package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
@Entity @Table(name="preco_historico") @Getter @Setter @NoArgsConstructor
public class PrecoHistorico { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;@ManyToOne @JoinColumn(name="fornecedor_id") public Fornecedor fornecedor;@ManyToOne @JoinColumn(name="ingrediente_id") public Ingrediente ingrediente;public BigDecimal preco;@Column(name="created_at",insertable=false,updatable=false) public OffsetDateTime createdAt; }
