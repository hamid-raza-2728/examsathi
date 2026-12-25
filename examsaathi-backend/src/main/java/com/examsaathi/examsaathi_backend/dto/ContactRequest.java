package com.examsaathi.examsaathi_backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @Size(max = 30, message = "Inquiry type is too long")
        String inquiryType,

        @NotBlank(message = "Name is required")
        @Size(max = 120, message = "Name is too long")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Please enter a valid email address")
        @Size(max = 160, message = "Email is too long")
        String email,

        @Size(max = 30, message = "Phone number is too long")
        String phone,

        @Size(max = 160, message = "Institute or school name is too long")
        String organizationName,

        @Size(max = 100, message = "City or district is too long")
        String cityDistrict,

        @Size(max = 160, message = "Classes or subjects field is too long")
        String classesSubjects,

        @Size(max = 40, message = "Student count is too long")
        String approxStudents,

        @Size(max = 200, message = "Subject is too long")
        String subject,

        @NotBlank(message = "Message is required")
        @Size(max = 4000, message = "Message is too long")
        String message) {
}
