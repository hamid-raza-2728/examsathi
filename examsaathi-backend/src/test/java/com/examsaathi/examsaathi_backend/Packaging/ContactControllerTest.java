package com.examsaathi.examsaathi_backend.Packaging;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.lang.reflect.Proxy;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.server.ResponseStatusException;

import com.examsaathi.examsaathi_backend.config.AdminTokenService;
import com.examsaathi.examsaathi_backend.dto.ContactRequest;
import com.examsaathi.examsaathi_backend.entity.ContactMessage;
import com.examsaathi.examsaathi_backend.repository.ContactMessageRepository;

class ContactControllerTest {

    private final List<ContactMessage> savedMessages = new ArrayList<>();
    private ContactController contactController;

    @BeforeEach
    void setUp() {
        savedMessages.clear();

        ContactMessageRepository repository = (ContactMessageRepository) Proxy.newProxyInstance(
                ContactMessageRepository.class.getClassLoader(),
                new Class<?>[] { ContactMessageRepository.class },
                (proxy, method, arguments) -> switch (method.getName()) {
                    case "save" -> {
                        ContactMessage msg = (ContactMessage) arguments[0];
                        savedMessages.add(msg);
                        yield msg;
                    }
                    case "findAllByOrderByCreatedAtDesc" -> List.copyOf(savedMessages);
                    case "findByInquiryTypeOrderByCreatedAtDesc" -> {
                        String type = (String) arguments[0];
                        yield savedMessages.stream()
                                .filter(m -> type.equals(m.getInquiryType()))
                                .toList();
                    }
                    default -> null;
                });

        AdminTokenService adminTokenService = new AdminTokenService();
        ReflectionTestUtils.setField(adminTokenService, "configuredToken", "secret-token");

        contactController = new ContactController(repository, adminTokenService);
    }

    @Test
    void submitStudentMessageDefaultsInquiryTypeAndSubject() {
        ContactRequest req = new ContactRequest(
                null,
                "Aarav Kumar",
                "Aarav@Example.com",
                null,
                null,
                null,
                null,
                null,
                "   ",
                "Please add Class 10 Maths chapter 8 short notes.");

        ResponseEntity<Map<String, Object>> response = contactController.submitMessage(req);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals("STUDENT", response.getBody().get("inquiryType"));
        assertEquals(1, savedMessages.size());

        ContactMessage saved = savedMessages.get(0);
        assertEquals("STUDENT", saved.getInquiryType());
        assertEquals("aarav@example.com", saved.getEmail());
        assertEquals("Website enquiry", saved.getSubject());
    }

    @Test
    void submitTeacherMessageSavesStructuredFields() {
        ContactRequest req = new ContactRequest(
                "teacher",
                "Prof. Rajesh Verma",
                "rajesh@school.in",
                "9876543210",
                "Patna High School",
                "Patna",
                "Class 12 Physics",
                null,
                "",
                "I want to share chapter-wise Physics notes and lectures.");

        ResponseEntity<Map<String, Object>> response = contactController.submitMessage(req);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals("TEACHER", response.getBody().get("inquiryType"));
        assertEquals(1, savedMessages.size());

        ContactMessage saved = savedMessages.get(0);
        assertEquals("9876543210", saved.getPhone());
        assertEquals("Patna High School", saved.getOrganizationName());
        assertEquals("Teacher collaboration enquiry", saved.getSubject());
    }

    @Test
    void submitCoachingMessageRequiresInstituteNameAndPhone() {
        ContactRequest missingOrg = new ContactRequest(
                "COACHING",
                "Suresh Sir",
                "suresh@coaching.in",
                "9876543210",
                "   ",
                "Gaya",
                "Class 10 & 12",
                "150-500",
                "Partner access",
                "We want portal access for our coaching.");

        ResponseStatusException ex = assertThrows(
                ResponseStatusException.class,
                () -> contactController.submitMessage(missingOrg));
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatusCode());
    }

    @Test
    void listMessagesRequiresAdminTokenAndSupportsTypeFilter() {
        assertThrows(ResponseStatusException.class,
                () -> contactController.listMessages(null, null));

        contactController.submitMessage(new ContactRequest(
                "COACHING",
                "Suresh Sir",
                "suresh@coaching.in",
                "9876543210",
                "Gaya Coaching",
                "Gaya",
                "Class 10 & 12",
                "150-500",
                "Partner access",
                "Need coaching access."));

        List<ContactMessage> coachingOnly = contactController.listMessages("secret-token", "coaching");
        assertEquals(1, coachingOnly.size());
        assertEquals("Gaya Coaching", coachingOnly.get(0).getOrganizationName());
    }
}
