package crud.crud;

import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class DatabaseTest implements CommandLineRunner {

    private final JdbcTemplate jdbcTemplate;

    public DatabaseTest(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(String... args) {

        String result = jdbcTemplate.queryForObject(
            "SELECT USER FROM DUAL",
            String.class
        );

        System.out.println("================================");
        System.out.println("ORACLE CONNECTION SUCCESS!");
        System.out.println("Connected User: " + result);
        System.out.println("================================");
    }
}
