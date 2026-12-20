package com.examsaathi.examsaathi_backend.Packaging;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examsaathi.examsaathi_backend.dto.AttemptResponse;
import com.examsaathi.examsaathi_backend.dto.AuthResponse;
import com.examsaathi.examsaathi_backend.dto.LoginRequest;
import com.examsaathi.examsaathi_backend.dto.RegisterRequest;
import com.examsaathi.examsaathi_backend.dto.UpdateProfileRequest;
import com.examsaathi.examsaathi_backend.dto.UserResponse;
import com.examsaathi.examsaathi_backend.entity.AppUser;
import com.examsaathi.examsaathi_backend.repository.MockTestAttemptRepository;
import com.examsaathi.examsaathi_backend.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final MockTestAttemptRepository attemptRepository;

    public AuthController(AuthService authService, MockTestAttemptRepository attemptRepository) {
        this.authService = authService;
        this.attemptRepository = attemptRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(request));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public UserResponse me(
            @RequestHeader(value = "Authorization", required = false) String authorization) {
        return UserResponse.from(authService.requireUser(authorization));
    }

    @PutMapping("/me")
    public UserResponse updateMe(
            @RequestHeader(value = "Authorization", required = false) String authorization,
            @Valid @RequestBody UpdateProfileRequest request) {
        AppUser user = authService.requireUser(authorization);
        return authService.updateProfile(user, request);
    }

    @GetMapping("/me/attempts")
    public List<AttemptResponse> myAttempts(
            @RequestHeader(value = "Authorization", required = false) String authorization) {
        AppUser user = authService.requireUser(authorization);
        return attemptRepository.findByUserIdOrderBySubmittedAtDesc(user.getId())
                .stream()
                .map(AttemptResponse::from)
                .toList();
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            @RequestHeader(value = "Authorization", required = false) String authorization) {
        authService.logout(authorization);
        return ResponseEntity.noContent().build();
    }
}
