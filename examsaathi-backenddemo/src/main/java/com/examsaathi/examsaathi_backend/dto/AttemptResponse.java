package com.examsaathi.examsaathi_backend.dto;

import java.time.Instant;

import com.examsaathi.examsaathi_backend.entity.MockTestAttempt;

public record AttemptResponse(
        Long id,
        String subjectName,
        String subjectCode,
        int score,
        int totalQuestions,
        int attemptedQuestions,
        Instant submittedAt) {

    public static AttemptResponse from(MockTestAttempt attempt) {
        return new AttemptResponse(
                attempt.getId(),
                attempt.getSubject() == null ? null : attempt.getSubject().getName(),
                attempt.getSubject() == null ? null : attempt.getSubject().getCode(),
                attempt.getScore(),
                attempt.getTotalQuestions(),
                attempt.getAttemptedQuestions(),
                attempt.getSubmittedAt());
    }
}
