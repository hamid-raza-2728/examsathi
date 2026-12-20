
package com.examsaathi.examsaathi_backend.dto;

import java.util.List;

public record TestResultResponse(
        int score,
        int totalQuestions,
        List<QuestionReview> review) {
    public record QuestionReview(
            Long questionId,
            String questionEn,
            String questionHi,
            Integer selectedOptionOrder,
            String selectedOptionEn,
            String selectedOptionHi,
            Integer correctOptionOrder,
            String correctOptionEn,
            String correctOptionHi,
            boolean correct,
            String explanationEn,
            String explanationHi) {
    }
}
