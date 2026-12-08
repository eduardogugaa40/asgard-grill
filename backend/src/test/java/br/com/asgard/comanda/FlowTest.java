package br.com.asgard.comanda;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest(properties={"spring.datasource.url=jdbc:h2:mem:comanda;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1","spring.datasource.driver-class-name=org.h2.Driver","spring.datasource.username=sa","spring.datasource.password=","app.jwt.secret=0123456789012345678901234567890123456789"})
@AutoConfigureMockMvc
class FlowTest {
 @Autowired MockMvc mvc;@Autowired ObjectMapper json;
 @Test @org.junit.jupiter.api.Timeout(30) void clientePodePedirEAdminConfirmarComBaixaDeEstoque() throws Exception {
  System.err.println("FLOW START");
  mvc.perform(get("/api/cardapio")).andExpect(status().isOk()).andExpect(jsonPath("$.content.length()").value(6));
  System.err.println("MENU OK");
  String signup=mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(json.writeValueAsString(Map.of("nome","Cliente Teste","email","cliente@teste.com","senha","senha12345","telefone","11999999999","endereco","Rua Teste 1")))).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
  String customerToken=json.readTree(signup).get("token").asText();
  String order=mvc.perform(post("/api/pedidos").header("Authorization","Bearer "+customerToken).contentType(MediaType.APPLICATION_JSON).content("{\"itens\":[{\"pratoId\":1,\"quantidade\":2,\"observacoes\":\"sem cebola\"}],\"enderecoEntrega\":\"Rua Teste 1\"}")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("RECEBIDO")).andReturn().getResponse().getContentAsString();
  long id=json.readTree(order).get("id").asLong();
  String login=mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("{\"email\":\"admin@email.com\",\"senha\":\"senha123\"}")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
  String adminToken=json.readTree(login).get("token").asText();
  mvc.perform(patch("/api/admin/pedidos/"+id+"/status").header("Authorization","Bearer "+adminToken).contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"CONFIRMADO\"}")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("CONFIRMADO"));
  mvc.perform(get("/api/admin/estoque/saldo").header("Authorization","Bearer "+adminToken)).andExpect(status().isOk()).andExpect(jsonPath("$.content[0].saldo").value(19600));
  mvc.perform(patch("/api/admin/pedidos/"+id+"/cancelar").header("Authorization","Bearer "+adminToken).contentType(MediaType.APPLICATION_JSON).content("{\"motivo\":\"teste\"}")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("CANCELADO"));
  mvc.perform(get("/api/admin/estoque/saldo").header("Authorization","Bearer "+adminToken)).andExpect(status().isOk()).andExpect(jsonPath("$.content[0].saldo").value(20000));
 }
}
