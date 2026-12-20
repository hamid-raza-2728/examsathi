package com.examsaathi.examsaathi_backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 120, message = "Name is too long")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Please enter a valid email address")
        @Size(max = 160, message = "Email is too long")
        String email,

        @Size(max = 200, message = "Subject is too long")
        String subject,

        @NotBlank(message = "Message is required")
        @Size(max = 4000, message = "Message is too long")
        String message) {
}
