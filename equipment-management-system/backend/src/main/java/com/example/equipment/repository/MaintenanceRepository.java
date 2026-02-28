package com.example.equipment.repository;

import com.example.equipment.entity.MaintenanceLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MaintenanceRepository extends JpaRepository<MaintenanceLog, Integer> {
    List<MaintenanceLog> findByEquipmentId(Integer equipmentId);
}
