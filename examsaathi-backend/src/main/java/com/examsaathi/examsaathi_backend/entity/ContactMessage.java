package com.examsaathi.examsaathi_backend.entity;

import java.time.Instant;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "contact_messages")
public class ContactMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "inquiry_type", nullable = false, length = 30)
    private String inquiryType = "STUDENT";

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, length = 160)
    private String email;

    @Column(length = 30)
    private String phone;

    @Column(name = "organization_name", length = 160)
    private String organizationName;

    @Column(name = "city_district", length = 100)
    private String cityDistrict;

    @Column(name = "classes_subjects", length = 160)
    private String classesSubjects;

    @Column(name = "approx_students", length = 40)
    private String approxStudents;

    @Column(length = 200)
    private String subject;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected ContactMessage() {
    }

    public ContactMessage(String name, String email, String subject, String message) {
        this("STUDENT", name, email, null, null, null, null, null, subject, message);
    }

    public ContactMessage(
            String inquiryType,
            String name,
            String email,
            String phone,
            String organizationName,
            String cityDistrict,
            String classesSubjects,
            String approxStudents,
            String subject,
            String message) {
        this.inquiryType = (inquiryType == null || inquiryType.isBlank()) ? "STUDENT" : inquiryType;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.organizationName = organizationName;
        this.cityDistrict = cityDistrict;
        this.classesSubjects = classesSubjects;
        this.approxStudents = approxStudents;
        this.subject = subject;
        this.message = message;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null) {
            createdAt = Instant.now();
        }
        if (inquiryType == null || inquiryType.isBlank()) {
            inquiryType = "STUDENT";
        }
    }

    public Long getId() {
        return id;
    }

    public String getInquiryType() {
        return inquiryType;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getOrganizationName() {
        return organizationName;
    }

    public String getCityDistrict() {
        return cityDistrict;
    }

    public String getClassesSubjects() {
        return classesSubjects;
    }

    public String getApproxStudents() {
        return approxStudents;
    }

    public String getSubject() {
        return subject;
    }

    public String getMessage() {
        return message;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
