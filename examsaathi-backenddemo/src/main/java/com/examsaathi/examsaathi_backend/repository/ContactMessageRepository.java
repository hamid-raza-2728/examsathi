package com.examsaathi.examsaathi_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examsaathi.examsaathi_backend.entity.ContactMessage;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
}
