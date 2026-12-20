package com.examsaathi.examsaathi_backend.Packaging;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examsaathi.examsaathi_backend.dto.ContactRequest;
import com.examsaathi.examsaathi_backend.entity.ContactMessage;
import com.examsaathi.examsaathi_backend.repository.ContactMessageRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactMessageRepository contactMessageRepository;

    public ContactController(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submitMessage(@Valid @RequestBody ContactRequest request) {
        String cleanSubject = (request.subject() == null || request.subject().isBlank())
                ? "Website enquiry"
                : request.subject().trim();

        ContactMessage saved = contactMessageRepository.save(new ContactMessage(
                request.name().trim(),
                request.email().trim().toLowerCase(),
                cleanSubject,
                request.message().trim()));

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", saved.getId(),
                "message", "Message received. Thank you for reaching out!"));
    }
}
