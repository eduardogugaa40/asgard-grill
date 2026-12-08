package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Getter @Setter @NoArgsConstructor
public class Prato { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne @JoinColumn(name="categoria_id") public Categoria categoria; public String nome,descricao; @Column(name="foto_url") public String fotoUrl; @Column(name="preco_venda") public BigDecimal precoVenda; @Column(name="tempo_preparo_min") public Integer tempoPreparoMin; @Column(name="modo_preparo") public String modoPreparo; public Integer rendimento=1; public String status="INATIVO"; }
