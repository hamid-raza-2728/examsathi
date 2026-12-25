package com.examsaathi.examsaathi_backend.entity;

import java.time.Instant;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "mock_test_attempts")
public class MockTestAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private AppUser user;

    @Column(nullable = false)
    private int score;

    @Column(name = "total_questions", nullable = false)
    private int totalQuestions;

    @Column(name = "attempted_questions", nullable = false)
    private int attemptedQuestions;

    @Column(name = "chapter_name", length = 200)
    private String chapterName;

    @Column(name = "submitted_at", nullable = false, updatable = false)
    private Instant submittedAt;

    protected MockTestAttempt() {
    }

    public MockTestAttempt(Subject subject, int score, int totalQuestions, int attemptedQuestions) {
        this(subject, null, score, totalQuestions, attemptedQuestions);
    }

    public MockTestAttempt(Subject subject, AppUser user, int score, int totalQuestions, int attemptedQuestions) {
        this(subject, user, score, totalQuestions, attemptedQuestions, null);
    }

    public MockTestAttempt(
            Subject subject,
            AppUser user,
            int score,
            int totalQuestions,
            int attemptedQuestions,
            String chapterName) {
        this.subject = subject;
        this.user = user;
        this.score = score;
        this.totalQuestions = totalQuestions;
        this.attemptedQuestions = attemptedQuestions;
        this.chapterName = chapterName;
    }

    @PrePersist
    void setSubmittedAt() {
        if (submittedAt == null) {
            submittedAt = Instant.now();
        }
    }

    public Long getId() {
        return id;
    }

    public Subject getSubject() {
        return subject;
    }

    public AppUser getUser() {
        return user;
    }

    public int getScore() {
        return score;
    }

    public int getTotalQuestions() {
        return totalQuestions;
    }

    public int getAttemptedQuestions() {
        return attemptedQuestions;
    }

    public String getChapterName() {
        return chapterName;
    }

    public Instant getSubmittedAt() {
        return submittedAt;
    }
}
