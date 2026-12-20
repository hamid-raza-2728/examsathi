
package com.examsaathi.examsaathi_backend.dto;

import java.util.List;

public class QuestionResponse {

    private Long id;
    private String questionEn;
    private String questionHi;
    private List<OptionResponse> options;

    public QuestionResponse() {
    }

    public QuestionResponse(Long id, String questionEn,
            String questionHi,
            List<OptionResponse> options) {
        this.id = id;
        this.questionEn = questionEn;
        this.questionHi = questionHi;
        this.options = options;
    }

    public Long getId() {
        return id;
    }

    public String getQuestionEn() {
        return questionEn;
    }

    public String getQuestionHi() {
        return questionHi;
    }

    public List<OptionResponse> getOptions() {
        return options;
    }
}
