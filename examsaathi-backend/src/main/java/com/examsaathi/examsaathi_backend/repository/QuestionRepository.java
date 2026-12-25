
package com.examsaathi.examsaathi_backend.repository;

import com.examsaathi.examsaathi_backend.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {

    List<Question> findBySubjectId(Long subjectId);
    long countBySubjectId(Long subjectId);

}
