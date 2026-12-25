
package com.examsaathi.examsaathi_backend.Packaging;

import com.examsaathi.examsaathi_backend.entity.Subject;
import com.examsaathi.examsaathi_backend.config.AdminTokenService;
import com.examsaathi.examsaathi_backend.service.SubjectService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/subjects")
public class SubjectController {

    private final SubjectService subjectService;
    private final AdminTokenService adminTokenService;

    public SubjectController(SubjectService subjectService, AdminTokenService adminTokenService) {
        this.subjectService = subjectService;
        this.adminTokenService = adminTokenService;
    }

    // Add a new subject
    @PostMapping
    public Subject addSubject(
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken,
            @RequestBody Subject subject) {
        adminTokenService.requireValidToken(adminToken);
        return subjectService.addSubject(subject);
    }

    // Get all subjects
    @GetMapping
    public List<Subject> getAllSubjects() {
        return subjectService.getAllSubjects();
    }

    // Get subject by ID
    @GetMapping("/{id}")
    public Subject getSubjectById(@PathVariable Long id) {
        return subjectService.getSubjectById(id);
    }

    @GetMapping("/code/{code}")
    public Subject getSubjectByCode(@PathVariable String code) {
        return subjectService.getSubjectByCode(code);
    }

    // Update subject
    @PutMapping("/{id}")
    public Subject updateSubject(
            @PathVariable Long id,
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken,
            @RequestBody Subject subject) {

        adminTokenService.requireValidToken(adminToken);
        return subjectService.updateSubject(id, subject);
    }

    // Delete subject
    @DeleteMapping("/{id}")
    public String deleteSubject(
            @PathVariable Long id,
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken) {
        adminTokenService.requireValidToken(adminToken);
        subjectService.deleteSubject(id);
        return "Subject deleted successfully!";
    }
}
