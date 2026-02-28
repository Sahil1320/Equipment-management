package com.example.equipment.controller;

import com.example.equipment.entity.MaintenanceLog;
import com.example.equipment.service.MaintenanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
public class MaintenanceController {

    @Autowired
    private MaintenanceService maintenanceService;

    @PostMapping
    public MaintenanceLog add(@RequestBody MaintenanceLog log) {
        return maintenanceService.addLog(log);
    }

    @GetMapping("/equipment/{equipmentId}")
    public List<MaintenanceLog> history(@PathVariable Integer equipmentId) {
        return maintenanceService.historyForEquipment(equipmentId);
    }
}
