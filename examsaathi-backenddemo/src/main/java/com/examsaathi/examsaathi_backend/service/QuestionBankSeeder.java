package com.examsaathi.examsaathi_backend.service;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.examsaathi.examsaathi_backend.entity.Question;
import com.examsaathi.examsaathi_backend.entity.QuestionOption;
import com.examsaathi.examsaathi_backend.entity.Subject;
import com.examsaathi.examsaathi_backend.repository.QuestionOptionRepository;
import com.examsaathi.examsaathi_backend.repository.QuestionRepository;
import com.examsaathi.examsaathi_backend.repository.SubjectRepository;

@Component
public class QuestionBankSeeder implements ApplicationRunner {

    private final ObjectMapper objectMapper;
    private final SubjectRepository subjectRepository;
    private final QuestionRepository questionRepository;
    private final QuestionOptionRepository optionRepository;

    public QuestionBankSeeder(
            ObjectMapper objectMapper,
            SubjectRepository subjectRepository,
            QuestionRepository questionRepository,
            QuestionOptionRepository optionRepository) {
        this.objectMapper = objectMapper;
        this.subjectRepository = subjectRepository;
        this.questionRepository = questionRepository;
        this.optionRepository = optionRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws Exception {
        ClassPathResource seedFile = new ClassPathResource("question-bank.json");
        if (!seedFile.exists()) {
            return;
        }

        List<SeedBank> banks;
        try (InputStream input = seedFile.getInputStream()) {
            banks = objectMapper.readValue(input, new TypeReference<>() {});
        }

        for (SeedBank bank : banks) {
            Subject subject = subjectRepository.findByCode(bank.code())
                    .orElseGet(() -> findOrCreateSubject(bank));

            if (subject.getCode() == null) {
                subject.setCode(bank.code());
                subject.setClassNumber(bank.classNumber());
                subject.setStream(bank.stream());
                subject = subjectRepository.save(subject);
            }

            if (questionRepository.countBySubjectId(subject.getId()) > 0) {
                continue;
            }

            List<Question> questions = new ArrayList<>();
            for (SeedQuestion seedQuestion : bank.questions()) {
                Question question = new Question();
                question.setQuestionEn(seedQuestion.questionEn());
                question.setQuestionHi(seedQuestion.questionHi());
                question.setExplanationEn(seedQuestion.explanationEn());
                question.setExplanationHi(seedQuestion.explanationHi());
                question.setSubject(subject);
                questions.add(question);
            }

            List<Question> savedQuestions = questionRepository.saveAll(questions);
            List<QuestionOption> options = new ArrayList<>();
            for (int questionIndex = 0; questionIndex < savedQuestions.size(); questionIndex++) {
                SeedQuestion seedQuestion = bank.questions().get(questionIndex);
                for (SeedOption seedOption : seedQuestion.options()) {
                    QuestionOption option = new QuestionOption();
                    option.setOptionEn(seedOption.optionEn());
                    option.setOptionHi(seedOption.optionHi());
                    option.setOptionOrder(seedOption.optionOrder());
                    option.setCorrectAnswer(seedOption.correctAnswer());
                    option.setQuestion(savedQuestions.get(questionIndex));
                    options.add(option);
                }
            }
            optionRepository.saveAll(options);
        }
    }

    private Subject findOrCreateSubject(SeedBank bank) {
        if (bank.code().equals("class10-science")) {
            return subjectRepository.findFirstByNameIgnoreCase("Science")
                    .orElseGet(() -> createSubject(bank));
        }
        return createSubject(bank);
    }

    private Subject createSubject(SeedBank bank) {
        Subject subject = new Subject();
        subject.setName(bank.name());
        subject.setCode(bank.code());
        subject.setClassNumber(bank.classNumber());
        subject.setStream(bank.stream());
        return subjectRepository.save(subject);
    }

    public record SeedBank(
            String code,
            String name,
            String classNumber,
            String stream,
            String subject,
            List<SeedQuestion> questions) {}

    public record SeedQuestion(
            String questionEn,
            String questionHi,
            String explanationEn,
            String explanationHi,
            List<SeedOption> options) {}

    public record SeedOption(
            String optionEn,
            String optionHi,
            Integer optionOrder,
            Boolean correctAnswer) {}
}
