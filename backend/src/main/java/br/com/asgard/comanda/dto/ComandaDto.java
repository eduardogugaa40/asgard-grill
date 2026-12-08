package br.com.asgard.comanda.dto;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
public class ComandaDto {
 public record PratoView(Long id,String nome,String descricao,String fotoUrl,BigDecimal precoVenda,Integer tempoPreparoMin,Long categoriaId,String categoria) {}
 public record ItemRequest(@NotNull Long pratoId,@Min(1) int quantidade,String observacoes) {}
 public record PedidoRequest(@NotEmpty List<ItemRequest> itens,@NotBlank String enderecoEntrega) {}
 public record ItemView(String prato,int quantidade,BigDecimal precoUnitario,String observacoes) {}
 public record PedidoView(Long id,String status,BigDecimal valorTotal,String enderecoEntrega,OffsetDateTime createdAt,List<ItemView> itens) {}
 public record StatusRequest(@NotBlank String status) {}
 public record CancelRequest(@NotBlank String motivo) {}
}
