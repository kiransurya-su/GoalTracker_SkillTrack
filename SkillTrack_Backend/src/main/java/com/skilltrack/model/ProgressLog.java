package com.skilltrack.model;

import jakarta.persistence.*;

@Entity
public class ProgressLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String note;
    private int progress;
    private String timestamp;

    @ManyToOne
    @JoinColumn(name = "goal_id")
    private Goal goal;

    public ProgressLog() {}

    public ProgressLog(String note, int progress, String timestamp, Goal goal) {
        this.note = note;
        this.progress = progress;
        this.timestamp = timestamp;
        this.goal = goal;
    }

    public Long getId() {
        return id;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }

    public int getProgress() {
        return progress;
    }

    public void setProgress(int progress) {
        this.progress = progress;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

    public Goal getGoal() {
        return goal;
    }

    public void setGoal(Goal goal) {
        this.goal = goal;
    }
}
