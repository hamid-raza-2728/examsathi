package com.examsaathi.examsaathi_backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 100, message = "Name is too long")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Enter a valid email")
        @Size(max = 190, message = "Email is too long")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 6, max = 72, message = "Password must be 6 to 72 characters")
        String password,

        @Size(max = 20, message = "Class is too long")
        String studentClass,

        @Size(max = 30, message = "Stream is too long")
        String stream,

        @Size(max = 50, message = "Board is too long")
        String board,

        @Size(max = 20, message = "Phone is too long")
        String phone) {

    public RegisterRequest(String name, String email, String password,
                           String studentClass, String board, String phone) {
        this(name, email, password, studentClass, null, board, phone);
    }
}
