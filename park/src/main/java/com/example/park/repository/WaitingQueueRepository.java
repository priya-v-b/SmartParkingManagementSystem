package com.example.park.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.park.entity.WaitingQueue;

public interface WaitingQueueRepository extends JpaRepository<WaitingQueue, Long> {

    List<WaitingQueue> findAllByOrderByRequestTimeAsc();

}