package com.examsaathi.examsaathi_backend.Packaging;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
@EnabledIfEnvironmentVariable(named = "RUN_MYSQL_INTEGRATION_TESTS", matches = "true")
class ExamsaathiBackenddemoApplicationTests {

	@Test
	void contextLoads() {
	}

}
