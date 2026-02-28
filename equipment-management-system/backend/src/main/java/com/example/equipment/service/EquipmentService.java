package com.example.equipment.service;

import com.example.equipment.entity.Equipment;
import com.example.equipment.repository.EquipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class EquipmentService {

    @Autowired
    private EquipmentRepository equipmentRepository;

    public List<Equipment> listAll() {
        return equipmentRepository.findAll();
    }

    public Equipment create(Equipment equipment) {
        // additional validation could go here
        return equipmentRepository.save(equipment);
    }

    public Equipment update(Integer id, Equipment updated) {
        Optional<Equipment> existingOpt = equipmentRepository.findById(id);
        if (existingOpt.isEmpty()) {
            throw new IllegalArgumentException("Equipment not found");
        }
        Equipment existing = existingOpt.get();
        existing.setName(updated.getName());
        existing.setType(updated.getType());
        existing.setStatus(updated.getStatus());
        existing.setLastCleanedDate(updated.getLastCleanedDate());

        // 30-day business rule
        if ("Active".equals(existing.getStatus())) {
            LocalDate clean = existing.getLastCleanedDate();
            if (clean != null && clean.isBefore(LocalDate.now().minusDays(30))) {
                throw new IllegalStateException("Equipment cannot be Active. Last cleaned more than 30 days ago.");
            }
        }

        return equipmentRepository.save(existing);
    }

    public void delete(Integer id) {
        equipmentRepository.deleteById(id);
    }

    public Equipment findById(Integer id) {
        return equipmentRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Equipment not found"));
    }
}
