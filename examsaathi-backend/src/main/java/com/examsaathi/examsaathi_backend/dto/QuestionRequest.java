
package com.examsaathi.examsaathi_backend.dto;

import java.util.List;

public class QuestionRequest {

    private String questionEn;
    private String questionHi;
    private String explanationEn;
    private String explanationHi;
    private Long subjectId;
    private List<OptionRequest> options;

    public String getQuestionEn() {
        return questionEn;
    }

    public void setQuestionEn(String questionEn) {
        this.questionEn = questionEn;
    }

    public String getQuestionHi() {
        return questionHi;
    }

    public void setQuestionHi(String questionHi) {
        this.questionHi = questionHi;
    }

    public String getExplanationEn() {
        return explanationEn;
    }

    public void setExplanationEn(String explanationEn) {
        this.explanationEn = explanationEn;
    }

    public String getExplanationHi() {
        return explanationHi;
    }

    public void setExplanationHi(String explanationHi) {
        this.explanationHi = explanationHi;
    }

    public Long getSubjectId() {
        return subjectId;
    }

    public void setSubjectId(Long subjectId) {
        this.subjectId = subjectId;
    }

    public List<OptionRequest> getOptions() {
        return options;
    }

    public void setOptions(List<OptionRequest> options) {
        this.options = options;
    }
}
