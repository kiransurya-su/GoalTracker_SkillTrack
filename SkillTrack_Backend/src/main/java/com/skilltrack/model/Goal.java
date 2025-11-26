package com.skilltrack.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private int progress;
    private String category;
    private String deadline;

    @OneToMany(mappedBy = "goal", cascade = CascadeType.ALL)
    private List<ProgressLog> progressLogs;

    public Goal() {}

    public Goal(String title, String description, int progress, String category, String deadline) {
        this.title = title;
        this.description = description;
        this.progress = progress;
        this.category = category;
        this.deadline = deadline;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int getProgress() {
        return progress;
    }

    public void setProgress(int progress) {
        this.progress = progress;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDeadline() {
        return deadline;
    }

    public void setDeadline(String deadline) {
        this.deadline = deadline;
    }
}
