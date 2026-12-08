package br.com.asgard.comanda.config;
import com.zaxxer.hikari.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import javax.sql.DataSource;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.*;
import org.springframework.beans.factory.annotation.Value;
@Configuration
public class RenderDatabaseConfig {
 @Bean @ConditionalOnProperty(name="DATABASE_URL") DataSource renderDataSource(@Value("${DATABASE_URL}") String raw){
  URI uri=URI.create(raw);if(!"postgresql".equals(uri.getScheme())&&!"postgres".equals(uri.getScheme()))throw new IllegalArgumentException("DATABASE_URL deve ser PostgreSQL");
  String[] auth=uri.getRawUserInfo().split(":",2);if(auth.length!=2)throw new IllegalArgumentException("Credenciais do banco inválidas");
  HikariConfig c=new HikariConfig();String path=uri.getRawPath();c.setJdbcUrl("jdbc:postgresql://"+uri.getHost()+":"+(uri.getPort()>0?uri.getPort():5432)+path+(uri.getRawQuery()==null?"":"?"+uri.getRawQuery()));
  c.setUsername(URLDecoder.decode(auth[0],StandardCharsets.UTF_8));c.setPassword(URLDecoder.decode(auth[1],StandardCharsets.UTF_8));c.setMaximumPoolSize(5);c.setMinimumIdle(0);return new HikariDataSource(c);
 }
}
