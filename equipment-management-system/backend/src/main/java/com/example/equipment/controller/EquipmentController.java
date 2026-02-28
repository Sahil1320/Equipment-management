package com.example.equipment.controller;

import com.example.equipment.entity.Equipment;
import com.example.equipment.entity.EquipmentType;
import com.example.equipment.repository.EquipmentTypeRepository;
import com.example.equipment.service.EquipmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment")
public class EquipmentController {

    @Autowired
    private EquipmentService equipmentService;

    @Autowired
    private EquipmentTypeRepository typeRepository;

    @GetMapping
    public List<Equipment> getAll() {
        return equipmentService.listAll();
    }

    @PostMapping
    public Equipment create(@RequestBody Equipment equipment) {
        return equipmentService.create(equipment);
    }

    @PutMapping("/{id}")
    public Equipment update(@PathVariable Integer id, @RequestBody Equipment equipment) {
        return equipmentService.update(id, equipment);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        equipmentService.delete(id);
    }

    @GetMapping("/types")
    public List<EquipmentType> getTypes() {
        return typeRepository.findAll();
    }
}
