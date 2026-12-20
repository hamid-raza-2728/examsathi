
package com.examsaathi.examsaathi_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "question_options")
public class QuestionOption {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String optionEn;

    @Column(nullable = false)
    private String optionHi;

    @Column(nullable = false)
    private Integer optionOrder;

    @ManyToOne
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @Column(nullable = false)
    private Boolean correctAnswer = false;

    public QuestionOption() {
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public Question getQuestion() {
        return question;
    }

    public void setQuestion(Question question) {
        this.question = question;
    }

    public Boolean getCorrectAnswer() {
        return correctAnswer;
    }

    public void setCorrectAnswer(Boolean correctAnswer) {
        this.correctAnswer = correctAnswer;
    }
}
