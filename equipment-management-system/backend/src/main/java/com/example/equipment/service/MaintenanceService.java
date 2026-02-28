package com.example.equipment.service;

import com.example.equipment.entity.MaintenanceLog;
import com.example.equipment.entity.Equipment;
import com.example.equipment.repository.MaintenanceRepository;
import com.example.equipment.repository.EquipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class MaintenanceService {

    @Autowired
    private MaintenanceRepository maintenanceRepository;

    @Autowired
    private EquipmentRepository equipmentRepository;

    public MaintenanceLog addLog(MaintenanceLog log) {
        // update equipment status and last cleaned date
        Equipment eq = log.getEquipment();
        if (eq != null && eq.getId() != null) {
            Equipment managed = equipmentRepository.findById(eq.getId())
                    .orElseThrow(() -> new IllegalArgumentException("Equipment not found"));
            managed.setStatus("Active");
            managed.setLastCleanedDate(log.getMaintenanceDate());
            equipmentRepository.save(managed);
        }
        return maintenanceRepository.save(log);
    }

    public List<MaintenanceLog> historyForEquipment(Integer equipmentId) {
        return maintenanceRepository.findByEquipmentId(equipmentId);
    }
}
