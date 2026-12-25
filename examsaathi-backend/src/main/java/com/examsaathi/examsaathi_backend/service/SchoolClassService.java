package com.examsaathi.examsaathi_backend.service;

import com.examsaathi.examsaathi_backend.entity.SchoolClass;
import com.examsaathi.examsaathi_backend.entity.Subject;

import com.examsaathi.examsaathi_backend.repository.SchoolClassRepository;
import com.examsaathi.examsaathi_backend.repository.SubjectRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SchoolClassService {

    private final SchoolClassRepository schoolClassRepository;
    private final SubjectRepository subjectRepository;

    // Constructor
    public SchoolClassService(
            SchoolClassRepository schoolClassRepository,
            SubjectRepository subjectRepository) {

        this.schoolClassRepository = schoolClassRepository;
        this.subjectRepository = subjectRepository;
    }

    // Add a new class
    public SchoolClass addClass(SchoolClass schoolClass) {
        return schoolClassRepository.save(schoolClass);
    }

    // Get all classes
    public List<SchoolClass> getAllClasses() {
        return schoolClassRepository.findAll();
    }

    // Add subject to a class
    public SchoolClass addSubjectToClass(Long classId, Long subjectId) {

        SchoolClass schoolClass = schoolClassRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found"));

        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        schoolClass.getSubjects().add(subject);

        return schoolClassRepository.save(schoolClass);
    }
    
    // Remove subject from a class
    public SchoolClass removeSubjectFromClass(Long classId, Long subjectId) {

        SchoolClass schoolClass = schoolClassRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found"));

        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        schoolClass.getSubjects().removeIf(
                s -> s.getId().equals(subject.getId()));

        return schoolClassRepository.save(schoolClass);
    }
    
    // Update an existing class
    public SchoolClass updateClass(Long id, SchoolClass updatedClass) {

        SchoolClass existingClass = schoolClassRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found"));

        existingClass.setName(updatedClass.getName());

        return schoolClassRepository.save(existingClass);
    }
    
    // Delete a class
    public void deleteClass(Long id) {

        SchoolClass schoolClass = schoolClassRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found"));

        schoolClassRepository.delete(schoolClass);
    }
    
    // Get class by ID
    public SchoolClass getClassById(Long id) {

        return schoolClassRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found"));
    }
}