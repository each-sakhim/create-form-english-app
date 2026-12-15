package com.saakhim.createform.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.saakhim.createform.entity.QuizSubmission;

import java.util.List;

public interface QuizSubmissionRepository extends JpaRepository<QuizSubmission, Long> {
    List<QuizSubmission> findAllByOrderBySubmittedAtDesc();
}