package com.examsaathi.examsaathi_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.examsaathi.examsaathi_backend.entity.ContactMessage;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
    List<ContactMessage> findAllByOrderByCreatedAtDesc();

    List<ContactMessage> findByInquiryTypeOrderByCreatedAtDesc(String inquiryType);
}
