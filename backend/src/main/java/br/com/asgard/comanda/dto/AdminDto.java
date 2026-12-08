package br.com.asgard.comanda.dto;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;
public class AdminDto {
 public record CategoriaRequest(@NotBlank String nome,String descricao,String status){}
 public record PratoRequest(@NotNull Long categoriaId,@NotBlank String nome,String descricao,String fotoUrl,@DecimalMin("0.01") BigDecimal precoVenda,@Min(1) int tempoPreparoMin,String modoPreparo,@Min(1) int rendimento,String status){}
 public record IngredienteRequest(@NotBlank String nome,@NotBlank String sku,@NotBlank String unidadePadrao,@DecimalMin("0") BigDecimal estoqueMinimo,@DecimalMin("0") BigDecimal custoUnitario,String status){}
 public record FichaItem(@NotNull Long ingredienteId,@DecimalMin("0.001") BigDecimal quantidade,@NotBlank String unidade,@DecimalMin("1.0") BigDecimal fatorCorrecao){}
 public record FichaRequest(@NotEmpty List<FichaItem> itens){}
 public record CustoView(BigDecimal custo,BigDecimal foodCost,String alerta){}
 public record MovimentoRequest(@NotNull Long ingredienteId,@NotNull BigDecimal quantidade,@NotBlank String motivo){}
 public record CategoriaView(Long id,String nome,String descricao,String status){}
 public record PratoView(Long id,Long categoriaId,String nome,String descricao,String fotoUrl,BigDecimal precoVenda,Integer tempoPreparoMin,String modoPreparo,Integer rendimento,String status){}
 public record IngredienteView(Long id,String nome,String sku,String unidadePadrao,BigDecimal estoqueMinimo,BigDecimal custoUnitario,BigDecimal saldo,String status){}
 public record FichaView(Long id,Long ingredienteId,String ingrediente,BigDecimal quantidade,String unidade,BigDecimal fatorCorrecao){}
 public record MovimentoView(Long id,Long ingredienteId,String ingrediente,String tipo,BigDecimal quantidade,String motivo,Long pedidoId,Long compraId,Long usuarioId,String lote,java.time.LocalDate validade,java.time.OffsetDateTime createdAt){}
}
