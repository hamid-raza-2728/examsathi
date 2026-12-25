package com.examsaathi.examsaathi_backend.service;

import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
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

@Service
public class AuthService {

    private static final Duration SESSION_TTL = Duration.ofDays(30);

    private final AppUserRepository userRepository;
    private final UserSessionRepository sessionRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(AppUserRepository userRepository, UserSessionRepository sessionRepository) {
        this.userRepository = userRepository;
        this.sessionRepository = sessionRepository;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = normalizeEmail(request.email());

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "An account with this email already exists. Please login.");
        }

        String normalizedClass = blankToNull(request.studentClass());
        String normalizedStream = "12".equals(normalizedClass) ? normalizeStream(request.stream()) : null;

        AppUser user = new AppUser(
                request.name().trim(),
                email,
                passwordEncoder.encode(request.password()),
                normalizedClass,
                normalizedStream,
                blankToNull(request.board()),
                blankToNull(request.phone()));
        user.setLastLoginAt(Instant.now());
        userRepository.save(user);

        return new AuthResponse(createSession(user), UserResponse.from(user));
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        AppUser user = userRepository.findByEmailIgnoreCase(normalizeEmail(request.email()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                    "Invalid email or password");
        }

        user.setLastLoginAt(Instant.now());
        userRepository.save(user);

        return new AuthResponse(createSession(user), UserResponse.from(user));
    }

    @Transactional(readOnly = true)
    public AppUser requireUser(String authorizationHeader) {
        String token = extractToken(authorizationHeader);
        UserSession session = sessionRepository.findByToken(token)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                        "Session expired. Please login again."));
        if (session.isExpired()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                    "Session expired. Please login again.");
        }
        return session.getUser();
    }

    /** Returns the logged-in user, or null when no token was sent (guest test). */
    @Transactional(readOnly = true)
    public AppUser resolveUser(String authorizationHeader) {
        if (authorizationHeader == null || authorizationHeader.isBlank()) {
            return null;
        }
        return requireUser(authorizationHeader);
    }

    @Transactional
    public UserResponse updateProfile(AppUser user, UpdateProfileRequest request) {
        String normalizedClass = blankToNull(request.studentClass());
        user.setName(request.name().trim());
        user.setStudentClass(normalizedClass);
        user.setStream("12".equals(normalizedClass) ? normalizeStream(request.stream()) : null);
        user.setBoard(blankToNull(request.board()));
        user.setPhone(blankToNull(request.phone()));
        return UserResponse.from(userRepository.save(user));
    }

    @Transactional
    public void logout(String authorizationHeader) {
        if (authorizationHeader == null || authorizationHeader.isBlank()) {
            return;
        }
        sessionRepository.deleteByToken(extractToken(authorizationHeader));
    }

    private String createSession(AppUser user) {
        String token = UUID.randomUUID().toString().replace("-", "")
                + UUID.randomUUID().toString().replace("-", "");
        sessionRepository.save(new UserSession(token, user, Instant.now().plus(SESSION_TTL)));
        return token;
    }

    private String extractToken(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                    "Session expired. Please login again.");
        }
        String token = authorizationHeader.substring("Bearer ".length()).trim();
        if (token.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                    "Session expired. Please login again.");
        }
        return token;
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private String normalizeStream(String value) {
        String clean = blankToNull(value);
        if (clean == null) {
            return null;
        }
        String lower = clean.toLowerCase();
        return switch (lower) {
            case "science", "commerce", "arts" -> lower;
            default -> null;
        };
    }
}
