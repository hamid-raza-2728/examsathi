package com.examsaathi.examsaathi_backend.Packaging;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.examsaathi.examsaathi_backend.config.AdminTokenService;
import com.examsaathi.examsaathi_backend.entity.SchoolClass;
import com.examsaathi.examsaathi_backend.service.SchoolClassService;

@RestController
@RequestMapping("/api/classes")
public class SchoolClassController {

    private final SchoolClassService schoolClassService;
    private final AdminTokenService adminTokenService;

    public SchoolClassController(
            SchoolClassService schoolClassService,
            AdminTokenService adminTokenService) {
        this.schoolClassService = schoolClassService;
        this.adminTokenService = adminTokenService;
    }

    @PostMapping
    public SchoolClass addClass(
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken,
            @RequestBody SchoolClass schoolClass) {
        adminTokenService.requireValidToken(adminToken);
        return schoolClassService.addClass(schoolClass);
    }

    @GetMapping
    public List<SchoolClass> getAllClasses() {
        return schoolClassService.getAllClasses();
    }

    @PutMapping("/{classId}/subjects/{subjectId}")
    public SchoolClass addSubjectToClass(
            @PathVariable Long classId,
            @PathVariable Long subjectId,
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken) {
        adminTokenService.requireValidToken(adminToken);
        return schoolClassService.addSubjectToClass(classId, subjectId);
    }

    @DeleteMapping("/{classId}/subjects/{subjectId}")
    public SchoolClass removeSubjectFromClass(
            @PathVariable Long classId,
            @PathVariable Long subjectId,
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken) {
        adminTokenService.requireValidToken(adminToken);
        return schoolClassService.removeSubjectFromClass(classId, subjectId);
    }

    @PutMapping("/{id}")
    public SchoolClass updateClass(
            @PathVariable Long id,
            @RequestBody SchoolClass schoolClass,
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken) {
        adminTokenService.requireValidToken(adminToken);
        return schoolClassService.updateClass(id, schoolClass);
    }

    @DeleteMapping("/{id}")
    public String deleteClass(
            @PathVariable Long id,
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken) {
        adminTokenService.requireValidToken(adminToken);
        schoolClassService.deleteClass(id);
        return "Class deleted successfully";
    }

    @GetMapping("/{id}")
    public SchoolClass getClassById(@PathVariable Long id) {
        return schoolClassService.getClassById(id);
    }
}
