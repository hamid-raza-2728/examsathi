package com.examsaathi.examsaathi_backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 100, message = "Name is too long")
        String name,

        @Size(max = 20, message = "Class is too long")
        String studentClass,

        @Size(max = 30, message = "Stream is too long")
        String stream,

        @Size(max = 50, message = "Board is too long")
        String board,

        @Size(max = 20, message = "Phone is too long")
        String phone) {

    public UpdateProfileRequest(String name, String studentClass, String board, String phone) {
        this(name, studentClass, null, board, phone);
    }
}
