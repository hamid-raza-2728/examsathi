
package com.examsaathi.examsaathi_backend.dto;

public class OptionRequest {

    private String optionEn;
    private String optionHi;
    private Integer optionOrder;
    private Boolean correctAnswer;

    public String getOptionEn() {
        return optionEn;
    }

    public void setOptionEn(String optionEn) {
        this.optionEn = optionEn;
    }

    public String getOptionHi() {
        return optionHi;
    }

    public void setOptionHi(String optionHi) {
        this.optionHi = optionHi;
    }

    public Integer getOptionOrder() {
        return optionOrder;
    }

    public void setOptionOrder(Integer optionOrder) {
        this.optionOrder = optionOrder;
    }

    public Boolean getCorrectAnswer() {
        return correctAnswer;
    }

    public void setCorrectAnswer(Boolean correctAnswer) {
        this.correctAnswer = correctAnswer;
    }
}
