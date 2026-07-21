package com.example.park.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.park.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    Optional<Booking> findByQrCode(String qrCode);

}