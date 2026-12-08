package br.com.asgard.comanda.dto;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import java.util.List;
public class CompraDto {
 public record FornecedorRequest(@NotBlank String razaoSocial,@NotBlank String cnpj,String telefone,@Email String email,String status){}
 public record FornecedorView(Long id,String razaoSocial,String cnpj,String telefone,String email,String status){}
 public record ProdutoRequest(@NotNull Long ingredienteId,@DecimalMin("0.0001") BigDecimal preco,@NotBlank String unidadeVenda){}
 public record ProdutoView(Long id,Long fornecedorId,String fornecedor,Long ingredienteId,String ingrediente,BigDecimal preco,String unidadeVenda){}
 public record ItemRequest(@NotNull Long ingredienteId,@DecimalMin("0.001") BigDecimal quantidade,@DecimalMin("0.0001") BigDecimal precoUnitario){}
 public record CompraRequest(@NotNull Long fornecedorId,@NotEmpty List<ItemRequest> itens){}
 public record CompraItemView(Long ingredienteId,String ingrediente,BigDecimal quantidade,BigDecimal precoUnitario,BigDecimal subtotal){}
 public record CompraView(Long id,Long fornecedorId,String fornecedor,String status,BigDecimal valorTotal,OffsetDateTime createdAt,List<CompraItemView> itens){}
 public record ReceberItem(Long ingredienteId,@NotBlank String lote,@NotNull LocalDate validade){}
 public record ReceberRequest(@NotEmpty List<ReceberItem> itens){}
 public record PrecoView(Long fornecedorId,String fornecedor,BigDecimal preco,OffsetDateTime createdAt){}
}
