
package com.examsaathi.examsaathi_backend.dto;

public class OptionResponse {

    private Long id;
    private String optionEn;
    private String optionHi;
    private Integer optionOrder;

    public OptionResponse() {
    }

    public OptionResponse(Long id, String optionEn,
            String optionHi, Integer optionOrder) {
        this.id = id;
        this.optionEn = optionEn;
        this.optionHi = optionHi;
        this.optionOrder = optionOrder;
    }

    public Long getId() {
        return id;
    }

    public String getOptionEn() {
        return optionEn;
    }

    public String getOptionHi() {
        return optionHi;
    }

    public Integer getOptionOrder() {
        return optionOrder;
    }
}
