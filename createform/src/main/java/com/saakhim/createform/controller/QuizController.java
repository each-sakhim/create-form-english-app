package com.saakhim.createform.controller;

import com.saakhim.createform.entity.QuizSubmission;
import com.saakhim.createform.repository.QuizSubmissionRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/quiz")
public class QuizController {

    private final QuizSubmissionRepository repository;

    public QuizController(QuizSubmissionRepository repository) {
        this.repository = repository;
    }

    // 1. រក្សាទុកលទ្ធផលពេលសិស្សចុច Check Answers
    @PostMapping("/submissions")
    public ResponseEntity<?> submitQuiz(@RequestBody QuizSubmission submission) {
        if (submission.getFullName() == null || submission.getFullName().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Full Name is required"));
        }
        submission.setFullName(submission.getFullName().trim());
        if (submission.getGroupName() != null) {
            submission.setGroupName(submission.getGroupName().trim());
        }
        QuizSubmission saved = repository.save(submission);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // 2. មើលបញ្ជីអ្នកដែលបានធ្វើទាំងអស់
    @GetMapping("/submissions")
    public List<QuizSubmission> getAllSubmissions() {
        return repository.findAllByOrderBySubmittedAtDesc();
    }

    // 3. លុបទិន្នន័យតាម ID (សម្រាប់ Admin)
    @DeleteMapping("/submissions/{id}")
    public ResponseEntity<?> deleteSubmission(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}