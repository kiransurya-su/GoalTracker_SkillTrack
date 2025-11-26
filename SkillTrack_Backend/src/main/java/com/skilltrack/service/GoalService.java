package com.skilltrack.service;

import com.skilltrack.model.Goal;
import com.skilltrack.repository.GoalRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GoalService {

    private final GoalRepository repo;

    public GoalService(GoalRepository repo) {
        this.repo = repo;
    }

    public List<Goal> getAllGoals() {
        return repo.findAll();
    }

    public Goal addGoal(Goal goal) {
        return repo.save(goal);
    }

    public Goal updateGoal(Long id, Goal newGoal) {
        Goal goal = repo.findById(id).orElseThrow();
        goal.setTitle(newGoal.getTitle());
        goal.setDescription(newGoal.getDescription());
        goal.setProgress(newGoal.getProgress());
        goal.setCategory(newGoal.getCategory());
        goal.setDeadline(newGoal.getDeadline());
        return repo.save(goal);
    }

    public void deleteGoal(Long id) {
        repo.deleteById(id);
    }
}
