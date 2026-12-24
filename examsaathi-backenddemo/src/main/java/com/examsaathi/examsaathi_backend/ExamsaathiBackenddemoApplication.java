package com.examsaathi.examsaathi_backend;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.stream.Collectors;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ExamsaathiBackenddemoApplication {

	public static void main(String[] args) {
		configureDatabaseUrlFromEnvironment();
		SpringApplication.run(ExamsaathiBackenddemoApplication.class, args);
	}

	static void configureDatabaseUrlFromEnvironment() {
		String rawUrl = firstNonBlank(
				System.getProperty("DB_URL"),
				System.getenv("DB_URL"),
				System.getProperty("DATABASE_URL"),
				System.getenv("DATABASE_URL"));
		if (rawUrl == null) {
			return;
		}
		if (rawUrl.startsWith("jdbc:")) {
			if (isBlank(System.getProperty("spring.datasource.url")) && isBlank(System.getenv("DB_URL"))) {
				System.setProperty("spring.datasource.url", rawUrl);
			}
			return;
		}
		if (!rawUrl.startsWith("postgres://") && !rawUrl.startsWith("postgresql://")) {
			return;
		}

		URI uri = URI.create(rawUrl);
		String host = uri.getHost();
		if (isBlank(host)) {
			return;
		}
		int port = uri.getPort();
		String path = uri.getPath() != null ? uri.getPath() : "";

		String query = uri.getRawQuery();
		String filteredQuery = "";
		if (!isBlank(query)) {
			filteredQuery = Arrays.stream(query.split("&"))
					.filter(param -> !param.isBlank() && !param.toLowerCase().startsWith("channel_binding="))
					.collect(Collectors.joining("&"));
		}

		StringBuilder jdbcUrl = new StringBuilder("jdbc:postgresql://").append(host);
		if (port > 0) {
			jdbcUrl.append(":").append(port);
		}
		jdbcUrl.append(path);
		if (!filteredQuery.isEmpty()) {
			jdbcUrl.append("?").append(filteredQuery);
		} else {
			jdbcUrl.append("?sslmode=require");
		}

		System.setProperty("spring.datasource.url", jdbcUrl.toString());

		String userInfo = uri.getRawUserInfo();
		if (!isBlank(userInfo)) {
			String[] parts = userInfo.split(":", 2);
			String username = URLDecoder.decode(parts[0], StandardCharsets.UTF_8);
			if (isBlank(System.getProperty("spring.datasource.username")) && isBlank(System.getenv("DB_USERNAME"))) {
				System.setProperty("spring.datasource.username", username);
			}
			if (parts.length > 1) {
				String password = URLDecoder.decode(parts[1], StandardCharsets.UTF_8);
				if (isBlank(System.getProperty("spring.datasource.password")) && isBlank(System.getenv("DB_PASSWORD"))) {
					System.setProperty("spring.datasource.password", password);
				}
			}
		}
	}

	private static String firstNonBlank(String... values) {
		for (String value : values) {
			if (!isBlank(value)) {
				return value.trim();
			}
		}
		return null;
	}

	private static boolean isBlank(String value) {
		return value == null || value.trim().isEmpty();
	}
}
