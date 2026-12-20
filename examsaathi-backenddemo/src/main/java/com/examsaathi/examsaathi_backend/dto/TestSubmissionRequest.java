
package com.examsaathi.examsaathi_backend.dto;

import java.util.List;

public record TestSubmissionRequest(
        Long subjectId,
        List<SubmittedAnswer> answers) {
    public record SubmittedAnswer(
            Long questionId,
            Integer selectedOptionOrder) {
    }
}
