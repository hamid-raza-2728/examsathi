package com.examsaathi.examsaathi_backend.Packaging;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.examsaathi.examsaathi_backend.config.AdminTokenService;
import com.examsaathi.examsaathi_backend.dto.ContactRequest;
import com.examsaathi.examsaathi_backend.entity.ContactMessage;
import com.examsaathi.examsaathi_backend.repository.ContactMessageRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private static final Set<String> ALLOWED_TYPES = Set.of("STUDENT", "TEACHER", "COACHING", "GENERAL");

    private final ContactMessageRepository contactMessageRepository;
    private final AdminTokenService adminTokenService;

    public ContactController(
            ContactMessageRepository contactMessageRepository,
            AdminTokenService adminTokenService) {
        this.contactMessageRepository = contactMessageRepository;
        this.adminTokenService = adminTokenService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submitMessage(@Valid @RequestBody ContactRequest request) {
        String normalizedType = normalizeInquiryType(request.inquiryType());

        String cleanPhone = trimOrNull(request.phone());
        String cleanOrg = trimOrNull(request.organizationName());
        String cleanCity = trimOrNull(request.cityDistrict());
        String cleanClasses = trimOrNull(request.classesSubjects());
        String cleanStudents = trimOrNull(request.approxStudents());

        if (("TEACHER".equals(normalizedType) || "COACHING".equals(normalizedType)) && cleanPhone == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Phone / WhatsApp number is required");
        }
        if ("COACHING".equals(normalizedType) && cleanOrg == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Coaching / Institute name is required");
        }

        String defaultSubject = switch (normalizedType) {
            case "TEACHER" -> "Teacher collaboration enquiry";
            case "COACHING" -> "Coaching / Institute access request";
            default -> "Website enquiry";
        };
        String cleanSubject = trimOrNull(request.subject());
        if (cleanSubject == null) {
            cleanSubject = defaultSubject;
        }

        ContactMessage saved = contactMessageRepository.save(new ContactMessage(
                normalizedType,
                request.name().trim(),
                request.email().trim().toLowerCase(Locale.ROOT),
                cleanPhone,
                cleanOrg,
                cleanCity,
                cleanClasses,
                cleanStudents,
                cleanSubject,
                request.message().trim()));

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", saved.getId() != null ? saved.getId() : 0L,
                "inquiryType", saved.getInquiryType(),
                "message", "Message received. Thank you for reaching out!"));
    }

    @GetMapping
    public List<ContactMessage> listMessages(
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken,
            @RequestParam(value = "inquiryType", required = false) String inquiryType) {
        adminTokenService.requireValidToken(adminToken);

        if (inquiryType != null && !inquiryType.isBlank()) {
            return contactMessageRepository.findByInquiryTypeOrderByCreatedAtDesc(
                    normalizeInquiryType(inquiryType));
        }
        return contactMessageRepository.findAllByOrderByCreatedAtDesc();
    }

    private String normalizeInquiryType(String raw) {
        if (raw == null || raw.isBlank()) {
            return "STUDENT";
        }
        String upper = raw.trim().toUpperCase(Locale.ROOT);
        return ALLOWED_TYPES.contains(upper) ? upper : "GENERAL";
    }

    private String trimOrNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
