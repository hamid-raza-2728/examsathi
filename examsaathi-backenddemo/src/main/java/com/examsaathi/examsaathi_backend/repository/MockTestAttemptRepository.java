package com.examsaathi.examsaathi_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examsaathi.examsaathi_backend.entity.MockTestAttempt;

public interface MockTestAttemptRepository extends JpaRepository<MockTestAttempt, Long> {

    java.util.List<MockTestAttempt> findByUserIdOrderBySubmittedAtDesc(Long userId);
}
