package br.com.asgard.comanda.model;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
@Entity @Table(name="fornecedor_produto") @Getter @Setter @NoArgsConstructor
public class FornecedorProduto { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne @JoinColumn(name="fornecedor_id") public Fornecedor fornecedor; @ManyToOne @JoinColumn(name="ingrediente_id") public Ingrediente ingrediente;public BigDecimal preco;@Column(name="unidade_venda") public String unidadeVenda; }
