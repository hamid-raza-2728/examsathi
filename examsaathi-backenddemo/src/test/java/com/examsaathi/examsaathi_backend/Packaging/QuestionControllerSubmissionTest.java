package com.examsaathi.examsaathi_backend.Packaging;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.Field;
import java.lang.reflect.Proxy;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.examsaathi.examsaathi_backend.config.AdminTokenService;
import com.examsaathi.examsaathi_backend.dto.TestResultResponse;
import com.examsaathi.examsaathi_backend.dto.TestSubmissionRequest;
import com.examsaathi.examsaathi_backend.entity.MockTestAttempt;
import com.examsaathi.examsaathi_backend.entity.Question;
import com.examsaathi.examsaathi_backend.entity.QuestionOption;
import com.examsaathi.examsaathi_backend.entity.Subject;
import com.examsaathi.examsaathi_backend.repository.QuestionOptionRepository;
import com.examsaathi.examsaathi_backend.repository.QuestionRepository;
import com.examsaathi.examsaathi_backend.repository.MockTestAttemptRepository;
import com.examsaathi.examsaathi_backend.service.AuthService;
import com.examsaathi.examsaathi_backend.service.QuestionService;

class QuestionControllerSubmissionTest {

    private static final long SUBJECT_ID = 7L;

    private QuestionRepository questionRepository;
    private QuestionOptionRepository optionRepository;
    private MockTestAttemptRepository attemptRepository;
    private QuestionController controller;
    private final Map<Long, Question> questions = new HashMap<>();
    private final Map<Long, List<QuestionOption>> options = new HashMap<>();
    private final AtomicInteger questionLookups = new AtomicInteger();
    private final AtomicInteger optionLookups = new AtomicInteger();
    private final java.util.ArrayList<MockTestAttempt> savedAttempts = new java.util.ArrayList<>();
    private long subjectQuestionCount;

    @BeforeEach
    void setUp() {
        questions.clear();
        options.clear();
        savedAttempts.clear();
        questionLookups.set(0);
        optionLookups.set(0);
        subjectQuestionCount = 0;
        questionRepository = (QuestionRepository) Proxy.newProxyInstance(
                QuestionRepository.class.getClassLoader(),
                new Class<?>[] { QuestionRepository.class },
                (proxy, method, arguments) -> switch (method.getName()) {
                    case "countBySubjectId" -> subjectQuestionCount;
                    case "findById" -> {
                        questionLookups.incrementAndGet();
                        yield Optional.ofNullable(questions.get((Long) arguments[0]));
                    }
                    default -> null;
                });
        optionRepository = (QuestionOptionRepository) Proxy.newProxyInstance(
                QuestionOptionRepository.class.getClassLoader(),
                new Class<?>[] { QuestionOptionRepository.class },
                (proxy, method, arguments) -> {
                    if (method.getName().equals("findByQuestionId")) {
                        optionLookups.incrementAndGet();
                        return options.getOrDefault((Long) arguments[0], List.of());
                    }
                    return null;
                });
        attemptRepository = (MockTestAttemptRepository) Proxy.newProxyInstance(
                MockTestAttemptRepository.class.getClassLoader(),
                new Class<?>[] { MockTestAttemptRepository.class },
                (proxy, method, arguments) -> {
                    if (method.getName().equals("save")) {
                        MockTestAttempt attempt = (MockTestAttempt) arguments[0];
                        savedAttempts.add(attempt);
                        return attempt;
                    }
                    return null;
                });
        controller = new QuestionController(
                new QuestionService(null, null, null),
                optionRepository,
                questionRepository,
                attemptRepository,
                new AdminTokenService(),
                new AuthService(null, null));
    }

    @Test
    void gradesCorrectAndSkippedAnswersAndReturnsReview() throws Exception {
        Question answeredQuestion = question(101L, SUBJECT_ID, "2 + 2?", "2 + 2 kya hai?");
        answeredQuestion.setExplanationEn("Add the two values.");
        answeredQuestion.setExplanationHi("Dono sankhya jodein.");
        Question skippedQuestion = question(102L, SUBJECT_ID, "Capital of Bihar?", "Bihar ki rajdhani?");

        questions.put(101L, answeredQuestion);
        questions.put(102L, skippedQuestion);
        subjectQuestionCount = 2;
        options.put(101L, List.of(
                option(1001L, 1, "3", "तीन", false),
                option(1002L, 2, "4", "चार", true)));
        options.put(102L, List.of(option(2001L, 1, "Patna", "पटना", true)));

        TestResultResponse result = controller.submitTest(null, new TestSubmissionRequest(
                SUBJECT_ID,
                List.of(
                        new TestSubmissionRequest.SubmittedAnswer(101L, 2),
                        new TestSubmissionRequest.SubmittedAnswer(102L, null)))).getBody();

        assertEquals(1, result.score());
        assertEquals(2, result.totalQuestions());
        assertEquals(2, result.review().size());
        assertTrue(result.review().get(0).correct());
        assertEquals("4", result.review().get(0).selectedOptionEn());
        assertEquals("Add the two values.", result.review().get(0).explanationEn());
        assertFalse(result.review().get(1).correct());
        assertNull(result.review().get(1).selectedOptionOrder());
        assertEquals("Patna", result.review().get(1).correctOptionEn());
        assertEquals(1, savedAttempts.size());
        assertNull(savedAttempts.get(0).getUser());
        assertEquals(SUBJECT_ID, savedAttempts.get(0).getSubject().getId());
        assertEquals(1, savedAttempts.get(0).getScore());
        assertEquals(2, savedAttempts.get(0).getTotalQuestions());
        assertEquals(1, savedAttempts.get(0).getAttemptedQuestions());
    }

    @Test
    void rejectsDuplicateQuestionIdsBeforeGrading() {
        subjectQuestionCount = 2;

        assertThrows(IllegalArgumentException.class, () -> controller.submitTest(null,
                new TestSubmissionRequest(
                        SUBJECT_ID,
                        List.of(
                                new TestSubmissionRequest.SubmittedAnswer(101L, 1),
                                new TestSubmissionRequest.SubmittedAnswer(101L, 2)))));

        assertEquals(0, questionLookups.get());
        assertEquals(0, optionLookups.get());
    }

    @Test
    void rejectsAQuestionFromAnotherSubject() throws Exception {
        subjectQuestionCount = 1;
        questions.put(303L, question(303L, 8L, "Q", "प्रश्न"));

        assertThrows(IllegalArgumentException.class, () -> controller.submitTest(null,
                new TestSubmissionRequest(
                        SUBJECT_ID,
                        List.of(new TestSubmissionRequest.SubmittedAnswer(303L, 1)))));

        assertEquals(1, questionLookups.get());
        assertEquals(0, optionLookups.get());
    }

    private Question question(long questionId, long subjectId, String english, String hindi) throws Exception {
        Subject subject = new Subject();
        Field id = Subject.class.getDeclaredField("id");
        id.setAccessible(true);
        id.set(subject, subjectId);

        Question question = new Question();
        question.setId(questionId);
        question.setQuestionEn(english);
        question.setQuestionHi(hindi);
        question.setSubject(subject);
        return question;
    }

    private QuestionOption option(long id, int order, String english, String hindi, boolean correct) {
        QuestionOption option = new QuestionOption();
        option.setId(id);
        option.setOptionOrder(order);
        option.setOptionEn(english);
        option.setOptionHi(hindi);
        option.setCorrectAnswer(correct);
        return option;
    }
}
