package com.examsaathi.examsaathi_backend.repository;

import com.examsaathi.examsaathi_backend.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
    Optional<Subject> findByCode(String code);
    Optional<Subject> findFirstByNameIgnoreCase(String name);
}
