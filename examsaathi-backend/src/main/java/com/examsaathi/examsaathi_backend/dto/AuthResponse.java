package com.examsaathi.examsaathi_backend.dto;

public record AuthResponse(
        String token,
        UserResponse user) {
}
