package com.examsaathi.examsaathi_backend.dto;

import java.time.Instant;

import com.examsaathi.examsaathi_backend.entity.AppUser;

public record UserResponse(
        Long id,
        String name,
        String email,
        String studentClass,
        String stream,
        String board,
        String phone,
        Instant createdAt,
        Instant lastLoginAt) {

    public static UserResponse from(AppUser user) {
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getStudentClass(),
                user.getStream(),
                user.getBoard(),
                user.getPhone(),
                user.getCreatedAt(),
                user.getLastLoginAt());
    }
}
