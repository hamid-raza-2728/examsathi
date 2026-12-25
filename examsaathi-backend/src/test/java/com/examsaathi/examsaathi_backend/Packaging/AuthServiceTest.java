package com.examsaathi.examsaathi_backend.Packaging;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.Proxy;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.examsaathi.examsaathi_backend.dto.AuthResponse;
import com.examsaathi.examsaathi_backend.dto.LoginRequest;
import com.examsaathi.examsaathi_backend.dto.RegisterRequest;
import com.examsaathi.examsaathi_backend.dto.UpdateProfileRequest;
import com.examsaathi.examsaathi_backend.dto.UserResponse;
import com.examsaathi.examsaathi_backend.entity.AppUser;
import com.examsaathi.examsaathi_backend.entity.UserSession;
import com.examsaathi.examsaathi_backend.repository.AppUserRepository;
import com.examsaathi.examsaathi_backend.repository.UserSessionRepository;
import com.examsaathi.examsaathi_backend.service.AuthService;

class AuthServiceTest {

    private final Map<String, AppUser> usersByEmail = new HashMap<>();
    private final Map<String, UserSession> sessionsByToken = new HashMap<>();
    private AuthService authService;

    @BeforeEach
    void setUp() {
        usersByEmail.clear();
        sessionsByToken.clear();

        AppUserRepository userRepository = (AppUserRepository) Proxy.newProxyInstance(
                AppUserRepository.class.getClassLoader(),
                new Class<?>[] { AppUserRepository.class },
                (proxy, method, arguments) -> switch (method.getName()) {
                    case "existsByEmailIgnoreCase" ->
                            usersByEmail.containsKey(((String) arguments[0]).toLowerCase());
                    case "findByEmailIgnoreCase" ->
                            Optional.ofNullable(usersByEmail.get(((String) arguments[0]).toLowerCase()));
                    case "save" -> {
                        AppUser user = (AppUser) arguments[0];
                        usersByEmail.put(user.getEmail().toLowerCase(), user);
                        yield user;
                    }
                    default -> null;
                });

        UserSessionRepository sessionRepository = (UserSessionRepository) Proxy.newProxyInstance(
                UserSessionRepository.class.getClassLoader(),
                new Class<?>[] { UserSessionRepository.class },
                (proxy, method, arguments) -> switch (method.getName()) {
                    case "save" -> {
                        UserSession session = (UserSession) arguments[0];
                        sessionsByToken.put(session.getToken(), session);
                        yield session;
                    }
                    case "findByToken" -> Optional.ofNullable(sessionsByToken.get((String) arguments[0]));
                    case "deleteByToken" -> {
                        sessionsByToken.remove((String) arguments[0]);
                        yield null;
                    }
                    default -> null;
                });

        authService = new AuthService(userRepository, sessionRepository);
    }

    @Test
    void registerHashesPasswordAndReturnsSession() {
        AuthResponse response = authService.register(new RegisterRequest(
                "Test Student", "Test@Example.com", "secret123", "10", "Bihar Board", null));

        assertNotNull(response.token());
        assertFalse(response.token().isBlank());
        assertEquals("test@example.com", response.user().email());
        assertEquals("Test Student", response.user().name());
        assertEquals("10", response.user().studentClass());

        AppUser saved = usersByEmail.get("test@example.com");
        assertNotNull(saved);
        assertFalse(saved.getPasswordHash().contains("secret123"));
        assertTrue(saved.getPasswordHash().startsWith("$2"));
        assertNotNull(saved.getLastLoginAt());
    }

    @Test
    void registerRejectsDuplicateEmail() {
        authService.register(new RegisterRequest(
                "First", "dup@example.com", "secret123", null, null, null));

        ResponseStatusException error = assertThrows(ResponseStatusException.class, () ->
                authService.register(new RegisterRequest(
                        "Second", "DUP@example.com", "secret123", null, null, null)));

        assertEquals(HttpStatus.CONFLICT, error.getStatusCode());
    }

    @Test
    void loginSucceedsWithCorrectPasswordAndRejectsWrongPassword() {
        authService.register(new RegisterRequest(
                "Student", "login@example.com", "secret123", "12", null, null));

        AuthResponse response = authService.login(new LoginRequest("login@example.com", "secret123"));
        assertEquals("login@example.com", response.user().email());

        AppUser user = authService.requireUser("Bearer " + response.token());
        assertEquals("login@example.com", user.getEmail());

        ResponseStatusException error = assertThrows(ResponseStatusException.class, () ->
                authService.login(new LoginRequest("login@example.com", "wrong-pass")));
        assertEquals(HttpStatus.UNAUTHORIZED, error.getStatusCode());
    }

    @Test
    void requireUserRejectsUnknownTokenAndLogoutInvalidatesSession() {
        AuthResponse response = authService.register(new RegisterRequest(
                "Student", "logout@example.com", "secret123", null, null, null));

        assertThrows(ResponseStatusException.class, () -> authService.requireUser("Bearer unknown"));
        assertThrows(ResponseStatusException.class, () -> authService.requireUser(null));

        authService.logout("Bearer " + response.token());
        assertThrows(ResponseStatusException.class,
                () -> authService.requireUser("Bearer " + response.token()));
    }

    @Test
    void registerAndUpdateProfilePersistsClassAndStream() {
        AuthResponse registered = authService.register(new RegisterRequest(
                "Inter Student", "inter@example.com", "secret123", "12", "Science", "Bihar Board", null));
        assertEquals("12", registered.user().studentClass());
        assertEquals("science", registered.user().stream());

        AppUser user = authService.requireUser("Bearer " + registered.token());
        UserResponse updatedToCommerce = authService.updateProfile(
                user, new UpdateProfileRequest("Inter Student", "12", "commerce", "Bihar Board", "9876543210"));
        assertEquals("commerce", updatedToCommerce.stream());

        UserResponse switchedToClass10 = authService.updateProfile(
                user, new UpdateProfileRequest("Inter Student", "10", "commerce", "Bihar Board", "9876543210"));
        assertEquals("10", switchedToClass10.studentClass());
        assertEquals(null, switchedToClass10.stream());
    }
}
