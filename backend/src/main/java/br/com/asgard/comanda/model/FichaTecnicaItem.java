package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="ficha_tecnica_item") @Getter @Setter @NoArgsConstructor
public class FichaTecnicaItem { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne @JoinColumn(name="prato_id") public Prato prato; @ManyToOne @JoinColumn(name="ingrediente_id") public Ingrediente ingrediente; public BigDecimal quantidade; public String unidade; @Column(name="fator_correcao") public BigDecimal fatorCorrecao; }
