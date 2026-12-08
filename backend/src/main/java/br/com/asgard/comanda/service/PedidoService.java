package br.com.asgard.comanda.service;
import br.com.asgard.comanda.dto.ComandaDto.*;
import br.com.asgard.comanda.model.*;
import br.com.asgard.comanda.repository.*;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.*;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
@Service
public class PedidoService {
 private final PedidoRepository pedidos;private final PedidoItemRepository itens;private final PratoRepository pratos;private final UsuarioRepository users;private final FichaTecnicaItemRepository fichas;private final IngredienteRepository ingredientes;private final EstoqueMovimentacaoRepository movimentos;
 public PedidoService(PedidoRepository p,PedidoItemRepository i,PratoRepository pr,UsuarioRepository u,FichaTecnicaItemRepository f,IngredienteRepository ing,EstoqueMovimentacaoRepository m){pedidos=p;itens=i;pratos=pr;users=u;fichas=f;ingredientes=ing;movimentos=m;}
 @Transactional public PedidoView criar(Long clienteId,PedidoRequest req){Usuario cliente=users.findById(clienteId).orElseThrow();Pedido pedido=new Pedido();pedido.cliente=cliente;pedido.enderecoEntrega=req.enderecoEntrega();pedido.updatedAt=OffsetDateTime.now();pedido.valorTotal=BigDecimal.ZERO;
  List<PedidoItem> novos=new ArrayList<>();for(ItemRequest r:req.itens()){Prato prato=pratos.findById(r.pratoId()).filter(p->"ATIVO".equals(p.status)).orElseThrow(()->new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Prato indisponível"));
   if(fichas.findByPratoId(prato.id).isEmpty())throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Prato sem ficha técnica");
   PedidoItem item=new PedidoItem();item.pedido=pedido;item.prato=prato;item.quantidade=r.quantidade();item.precoUnitario=prato.precoVenda;item.observacoes=r.observacoes();novos.add(item);pedido.valorTotal=pedido.valorTotal.add(prato.precoVenda.multiply(BigDecimal.valueOf(r.quantidade())));}
  Map<Ingrediente,BigDecimal> consumo=new HashMap<>();for(PedidoItem item:novos)for(FichaTecnicaItem ficha:fichas.findByPratoId(item.prato.id)){BigDecimal qtd=ficha.quantidade.multiply(ficha.fatorCorrecao).multiply(BigDecimal.valueOf(item.quantidade)).divide(BigDecimal.valueOf(item.prato.rendimento),3,java.math.RoundingMode.UP);consumo.merge(ficha.ingrediente,qtd,BigDecimal::add);}for(var e:consumo.entrySet())if(e.getKey().saldo.compareTo(e.getValue())<0)throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Estoque insuficiente: "+e.getKey().nome);
  pedidos.save(pedido);itens.saveAll(novos);return view(pedido);
 }
 public Page<PedidoView> meus(Long clienteId,Pageable page){return pedidos.findByClienteId(clienteId,page).map(this::view);}
 public Page<PedidoView> todos(Pageable page){return pedidos.findAll(page).map(this::view);}
 public PedidoView detalhe(Long id,Usuario usuario){Pedido p=obter(id);if("CLIENTE".equals(usuario.perfil)&&!p.cliente.id.equals(usuario.id))throw new ResponseStatusException(HttpStatus.FORBIDDEN);return view(p);}
 @Transactional public PedidoView status(Long id,String novo,Usuario usuario){Pedido p=obter(id);List<String> ciclo=List.of("RECEBIDO","CONFIRMADO","EM_PREPARO","PRONTO","SAIU_ENTREGA","FINALIZADO");int atual=ciclo.indexOf(p.status);if(atual<0||atual+1>=ciclo.size()||!ciclo.get(atual+1).equals(novo))throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Transição inválida");
  if("COZINHEIRO".equals(usuario.perfil)&&!(novo.equals("EM_PREPARO")||novo.equals("PRONTO")))throw new ResponseStatusException(HttpStatus.FORBIDDEN);
  if("CONFIRMADO".equals(novo)){Map<Ingrediente,BigDecimal> consumo=new HashMap<>();for(PedidoItem item:itens.findByPedidoId(id))for(FichaTecnicaItem ficha:fichas.findByPratoId(item.prato.id)){BigDecimal qtd=ficha.quantidade.multiply(ficha.fatorCorrecao).multiply(BigDecimal.valueOf(item.quantidade)).divide(BigDecimal.valueOf(item.prato.rendimento),3,java.math.RoundingMode.UP);consumo.merge(ficha.ingrediente,qtd,BigDecimal::add);}List<Ingrediente> ordem=consumo.keySet().stream().sorted(Comparator.comparing(i->i.id)).toList();for(Ingrediente ref:ordem){Ingrediente ing=ingredientes.lockById(ref.id).orElseThrow();if(ing.saldo.compareTo(consumo.get(ref))<0)throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Estoque insuficiente: "+ing.nome);}for(Ingrediente ref:ordem){Ingrediente ing=ingredientes.lockById(ref.id).orElseThrow();BigDecimal qtd=consumo.get(ref);ing.saldo=ing.saldo.subtract(qtd);ingredientes.save(ing);movimento(ing,"SAIDA","VENDA",qtd,p,usuario);}}
  p.status=novo;p.updatedAt=OffsetDateTime.now();return view(pedidos.save(p));
 }
 @Transactional public PedidoView cancelar(Long id,String motivo,Usuario usuario){Pedido p=obter(id);if("CANCELADO".equals(p.status)||"FINALIZADO".equals(p.status))throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,"Pedido encerrado");if(List.of("EM_PREPARO","PRONTO","SAIU_ENTREGA").contains(p.status)&&!List.of("ADMIN","GERENTE").contains(usuario.perfil))throw new ResponseStatusException(HttpStatus.FORBIDDEN);
  if("CLIENTE".equals(usuario.perfil)&&!p.cliente.id.equals(usuario.id))throw new ResponseStatusException(HttpStatus.FORBIDDEN);
  if(!"RECEBIDO".equals(p.status)){for(PedidoItem item:itens.findByPedidoId(id))for(FichaTecnicaItem f:fichas.findByPratoId(item.prato.id)){BigDecimal qtd=f.quantidade.multiply(f.fatorCorrecao).multiply(BigDecimal.valueOf(item.quantidade)).divide(BigDecimal.valueOf(item.prato.rendimento),3,java.math.RoundingMode.UP);f.ingrediente.saldo=f.ingrediente.saldo.add(qtd);ingredientes.save(f.ingrediente);movimento(f.ingrediente,"ESTORNO","ESTORNO",qtd,p,usuario);}}
  p.status="CANCELADO";p.motivoCancelamento=motivo;p.updatedAt=OffsetDateTime.now();return view(pedidos.save(p));}
 private void movimento(Ingrediente i,String tipo,String motivo,BigDecimal qtd,Pedido p,Usuario u){EstoqueMovimentacao m=new EstoqueMovimentacao();m.ingrediente=i;m.tipo=tipo;m.motivo=motivo;m.quantidade=qtd;m.pedido=p;m.usuario=u;movimentos.save(m);}
 private Pedido obter(Long id){return pedidos.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Pedido não encontrado"));}
 private PedidoView view(Pedido p){return new PedidoView(p.id,p.status,p.valorTotal,p.enderecoEntrega,p.createdAt,itens.findByPedidoId(p.id).stream().map(i->new ItemView(i.prato.nome,i.quantidade,i.precoUnitario,i.observacoes)).toList());}
}
