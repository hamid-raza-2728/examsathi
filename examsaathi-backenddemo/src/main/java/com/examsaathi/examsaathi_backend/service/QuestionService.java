
package com.examsaathi.examsaathi_backend.service;

import com.examsaathi.examsaathi_backend.entity.Question;
import com.examsaathi.examsaathi_backend.entity.QuestionOption;
import com.examsaathi.examsaathi_backend.entity.Subject;
import com.examsaathi.examsaathi_backend.repository.QuestionRepository;
import com.examsaathi.examsaathi_backend.repository.QuestionOptionRepository;
import com.examsaathi.examsaathi_backend.repository.SubjectRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import com.examsaathi.examsaathi_backend.dto.QuestionRequest;
import com.examsaathi.examsaathi_backend.dto.OptionRequest;
import java.util.ArrayList;
@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final QuestionOptionRepository optionRepository;
    private final SubjectRepository subjectRepository;

    public QuestionService(
            QuestionRepository questionRepository,
            QuestionOptionRepository optionRepository,
            SubjectRepository subjectRepository) {

        this.questionRepository = questionRepository;
        this.optionRepository = optionRepository;
        this.subjectRepository = subjectRepository;
    }

    @Transactional
    public Question saveQuestion(
            Question question,
            List<QuestionOption> options,
            Long subjectId) {

        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        question.setSubject(subject);

        Question savedQuestion = questionRepository.save(question);

        for (QuestionOption option : options) {
            option.setQuestion(savedQuestion);
        }

        optionRepository.saveAll(options);

        return savedQuestion;
    }

    public List<Question> getQuestionsBySubject(Long subjectId) {
        return questionRepository.findBySubjectId(subjectId);
    }

@Transactional
public List<Long> saveQuestions(List<QuestionRequest> requests) {

    List<Long> savedIds = new ArrayList<>();

    for (QuestionRequest request : requests) {

        Question question = new Question();
        question.setQuestionEn(request.getQuestionEn());
        question.setQuestionHi(request.getQuestionHi());
        question.setExplanationEn(request.getExplanationEn());
        question.setExplanationHi(request.getExplanationHi());

        Subject subject = subjectRepository.findById(request.getSubjectId())
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        question.setSubject(subject);

        Question savedQuestion = questionRepository.save(question);

        for (OptionRequest option : request.getOptions()) {

            QuestionOption qOption = new QuestionOption();

            qOption.setOptionEn(option.getOptionEn());
            qOption.setOptionHi(option.getOptionHi());
            qOption.setOptionOrder(option.getOptionOrder());
            qOption.setCorrectAnswer(option.getCorrectAnswer());
            qOption.setQuestion(savedQuestion);

            optionRepository.save(qOption);
        }

        savedIds.add(savedQuestion.getId());
    }

    return savedIds;
}

}
