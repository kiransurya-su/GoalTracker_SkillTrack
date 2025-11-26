package com.skilltrack.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.skilltrack.model.ProgressLog;

import java.util.List;

public interface ProgressLogRepository extends JpaRepository<ProgressLog, Long> {
    List<ProgressLog> findByGoalId(Long goalId);
}
