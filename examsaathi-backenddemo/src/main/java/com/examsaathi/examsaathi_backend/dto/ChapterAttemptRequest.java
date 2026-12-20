package com.examsaathi.examsaathi_backend.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChapterAttemptRequest(
        @NotBlank(message = "Subject code is required")
        @Size(max = 120)
        String subjectCode,

        @NotBlank(message = "Subject name is required")
        @Size(max = 120)
        String subjectName,

        @Size(max = 16)
        String classNumber,

        @NotBlank(message = "Chapter name is required")
        @Size(max = 200)
        String chapterName,

        @Min(0)
        @Max(500)
        int score,

        @Min(1)
        @Max(500)
        int totalQuestions,

        @Min(0)
        @Max(500)
        int attemptedQuestions) {
}
