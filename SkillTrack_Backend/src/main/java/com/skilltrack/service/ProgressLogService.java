package com.skilltrack.service;

import com.skilltrack.model.Goal;
import com.skilltrack.model.ProgressLog;
import com.skilltrack.repository.ProgressLogRepository;
import com.skilltrack.repository.GoalRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProgressLogService {

    private final ProgressLogRepository repo;
    private final GoalRepository goalRepo;

    public ProgressLogService(ProgressLogRepository repo, GoalRepository goalRepo) {
        this.repo = repo;
        this.goalRepo = goalRepo;
    }

    // ✅ Add log AND update goal progress
    public ProgressLog addLog(Long goalId, ProgressLog log) {
        Goal goal = goalRepo.findById(goalId).orElseThrow();

        // Link log to goal
        log.setGoal(goal);

        // ✅ Update goal progress
        goal.setProgress(log.getProgress());
        goalRepo.save(goal);

        // Save log
        return repo.save(log);
    }

    public List<ProgressLog> getLogs(Long goalId) {
        return repo.findByGoalId(goalId);
    }

    public void deleteLog(Long logId) {
        repo.deleteById(logId);
    }
}
