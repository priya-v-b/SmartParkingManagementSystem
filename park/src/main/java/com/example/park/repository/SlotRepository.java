package com.example.park.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.park.entity.Slot;

public interface SlotRepository extends JpaRepository<Slot, Long> {

    List<Slot> findByAvailableTrue();

    Slot findBySlotNumber(String slotNumber);

    long countByAvailableTrue();

    long countByAvailableFalse();
}