package com.skilltrack.controller;

import com.skilltrack.model.ProgressLog;
import com.skilltrack.service.ProgressLogService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin
public class ProgressLogController {

    private final ProgressLogService service;

    public ProgressLogController(ProgressLogService service) {
        this.service = service;
    }

    @PostMapping("/{goalId}")
    public ProgressLog addLog(@PathVariable Long goalId, @RequestBody ProgressLog log) {
        return service.addLog(goalId, log);
    }

    @GetMapping("/{goalId}")
    public List<ProgressLog> getLogs(@PathVariable Long goalId) {
        return service.getLogs(goalId);
    }
    @DeleteMapping("/{logId}")
    public void deleteLog(@PathVariable Long logId) {
        service.deleteLog(logId);
    }

}
