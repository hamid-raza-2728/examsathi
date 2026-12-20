
package com.examsaathi.examsaathi_backend.Packaging;

import com.examsaathi.examsaathi_backend.dto.*;
import com.examsaathi.examsaathi_backend.entity.*;
import com.examsaathi.examsaathi_backend.config.AdminTokenService;
import com.examsaathi.examsaathi_backend.repository.QuestionOptionRepository;
import com.examsaathi.examsaathi_backend.repository.QuestionRepository;
import com.examsaathi.examsaathi_backend.repository.MockTestAttemptRepository;
import com.examsaathi.examsaathi_backend.service.AuthService;
import com.examsaathi.examsaathi_backend.service.QuestionService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionService questionService;
    private final QuestionOptionRepository optionRepository;
    private final QuestionRepository questionRepository;
    private final MockTestAttemptRepository attemptRepository;
    private final AdminTokenService adminTokenService;
    private final AuthService authService;

    public QuestionController(
            QuestionService questionService,
            QuestionOptionRepository optionRepository,
            QuestionRepository questionRepository,
            MockTestAttemptRepository attemptRepository,
            AdminTokenService adminTokenService,
            AuthService authService) {

        this.questionService = questionService;
        this.optionRepository = optionRepository;
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
        this.adminTokenService = adminTokenService;
        this.authService = authService;
    }

    // Add Question
    @PostMapping
    public ResponseEntity<Long> addQuestion(
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken,
            @RequestBody QuestionRequest request) {

        adminTokenService.requireValidToken(adminToken);

        if (request.getOptions() == null ||
                request.getOptions().size() != 4) {
            throw new IllegalArgumentException(
                    "Exactly four options are required");
        }

        long correctCount = request.getOptions().stream()
                .filter(option -> Boolean.TRUE.equals(option.getCorrectAnswer()))
                .count();

        if (correctCount != 1) {
            throw new IllegalArgumentException(
                    "Exactly one correct answer is required");
        }

        Question question = new Question();

        question.setQuestionEn(request.getQuestionEn());
        question.setQuestionHi(request.getQuestionHi());
        question.setExplanationEn(request.getExplanationEn());
        question.setExplanationHi(request.getExplanationHi());

        List<QuestionOption> options = request.getOptions()
                .stream()
                .map(option -> {
                    QuestionOption qOption = new QuestionOption();

                    qOption.setOptionEn(option.getOptionEn());
                    qOption.setOptionHi(option.getOptionHi());
                    qOption.setOptionOrder(option.getOptionOrder());
                    qOption.setCorrectAnswer(option.getCorrectAnswer());

                    return qOption;
                })
                .toList();

        Question saved = questionService.saveQuestion(
                question, options, request.getSubjectId());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(saved.getId());
    }

    // Get Questions By Subject
    @GetMapping("/subject/{subjectId}")
    public List<QuestionResponse> getQuestions(
            @PathVariable Long subjectId) {

        List<Question> questions = questionService.getQuestionsBySubject(subjectId);

        return questions.stream()
                .map(question -> {

                    List<OptionResponse> options = optionRepository.findByQuestionId(question.getId())
                            .stream()
                            .map(option -> new OptionResponse(
                                    option.getId(),
                                    option.getOptionEn(),
                                    option.getOptionHi(),
                                    option.getOptionOrder()))
                            .toList();

                    return new QuestionResponse(
                            question.getId(),
                            question.getQuestionEn(),
                            question.getQuestionHi(),
                            options);
                })
                .toList();
    }

    // Bulk Import Questions
    @PostMapping("/bulk")
    public ResponseEntity<List<Long>> addQuestions(
            @RequestHeader(value = "X-Admin-Token", required = false) String adminToken,
            @RequestBody List<QuestionRequest> requests) {

        adminTokenService.requireValidToken(adminToken);

        if (requests == null || requests.isEmpty()) {
            throw new IllegalArgumentException(
                    "Questions cannot be empty");
        }

        for (QuestionRequest request : requests) {

            if (request.getOptions() == null ||
                    request.getOptions().size() != 4) {
                throw new IllegalArgumentException(
                        "Every question must have exactly four options");
            }

            long correctCount = request.getOptions().stream()
                    .filter(option -> Boolean.TRUE.equals(option.getCorrectAnswer()))
                    .count();

            if (correctCount != 1) {
                throw new IllegalArgumentException(
                        "Every question must have exactly one correct answer");
            }
        }

        List<Long> savedIds = questionService.saveQuestions(requests);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedIds);
    }

    // Submit Test and Calculate Result
    @PostMapping("/submit")
    public ResponseEntity<TestResultResponse> submitTest(
            @RequestHeader(value = "Authorization", required = false) String authorization,
            @RequestBody TestSubmissionRequest request) {

        // Logged-in user ka result usi ke account me save hoga; guest bhi test de sakta hai.
        AppUser currentUser = authService.resolveUser(authorization);

        if (request.subjectId() == null || request.answers() == null || request.answers().isEmpty()) {
            throw new IllegalArgumentException(
                    "A subject and at least one answer are required");
        }

        long uniqueQuestionIds = request.answers().stream()
                .map(TestSubmissionRequest.SubmittedAnswer::questionId)
                .distinct()
                .count();

        if (uniqueQuestionIds != request.answers().size()
                || questionRepository.countBySubjectId(request.subjectId()) != request.answers().size()) {
            throw new IllegalArgumentException("Submit each question in this test exactly once");
        }

        int score = 0;
        int attemptedQuestions = 0;
        Subject submittedSubject = null;

        List<TestResultResponse.QuestionReview> reviews = new ArrayList<>();

        for (TestSubmissionRequest.SubmittedAnswer answer : request.answers()) {

            Question question = questionRepository
                    .findById(answer.questionId())
                    .orElseThrow(() -> new RuntimeException("Question not found"));

            submittedSubject = question.getSubject();

            if (!question.getSubject().getId()
                    .equals(request.subjectId())) {
                throw new IllegalArgumentException(
                        "Invalid subject for question");
            }

            List<QuestionOption> options = optionRepository.findByQuestionId(question.getId());

            QuestionOption correctOption = options.stream()
                    .filter(option -> Boolean.TRUE.equals(option.getCorrectAnswer()))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Correct answer not found"));

            QuestionOption selectedOption = answer.selectedOptionOrder() == null
                    ? null
                    : options.stream()
                            .filter(option -> option.getOptionOrder().equals(
                                    answer.selectedOptionOrder()))
                            .findFirst()
                            .orElseThrow(() -> new IllegalArgumentException(
                                    "Invalid option"));

            boolean isCorrect = selectedOption != null &&
                    selectedOption.getId().equals(correctOption.getId());

            if (selectedOption != null) {
                attemptedQuestions++;
            }

            if (isCorrect) {
                score++;
            }

            reviews.add(new TestResultResponse.QuestionReview(
                    question.getId(),
                    question.getQuestionEn(),
                    question.getQuestionHi(),

                    selectedOption == null
                            ? null
                            : selectedOption.getOptionOrder(),

                    selectedOption == null
                            ? null
                            : selectedOption.getOptionEn(),

                    selectedOption == null
                            ? null
                            : selectedOption.getOptionHi(),

                    correctOption.getOptionOrder(),
                    correctOption.getOptionEn(),
                    correctOption.getOptionHi(),

                    isCorrect,

                    question.getExplanationEn(),
                    question.getExplanationHi()));
        }

        TestResultResponse result = new TestResultResponse(
                score,
                reviews.size(),
                reviews);

        attemptRepository.save(new MockTestAttempt(
                submittedSubject,
                currentUser,
                score,
                reviews.size(),
                attemptedQuestions));

        return ResponseEntity.ok(result);
    }
}
