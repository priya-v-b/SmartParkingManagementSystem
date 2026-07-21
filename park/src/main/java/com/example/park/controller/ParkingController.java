package com.example.park.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.park.dto.BookingRequest;
import com.example.park.dto.BookingResponse;
import com.example.park.dto.DashboardResponse;
import com.example.park.dto.QrRequest;
import com.example.park.entity.Booking;
import com.example.park.service.ParkingService;

@RestController
@RequestMapping("/api/parking")
@CrossOrigin("*")
public class ParkingController {

    @Autowired
    private ParkingService parkingService;

    // Book Slot
    @PostMapping("/book")
    public BookingResponse bookSlot(@RequestBody BookingRequest request) {
        return parkingService.bookSlot(request);
    }

    // Check In using QR Code
    @PostMapping("/checkin")
    public String checkIn(@RequestBody QrRequest request) {
        return parkingService.checkIn(request.getQrCode());
    }

    // Check Out using QR Code
    @PostMapping("/checkout")
    public String checkOut(@RequestBody QrRequest request) {
        return parkingService.checkOut(request.getQrCode());
    }

    // Get All Bookings
    @GetMapping("/bookings")
    public List<Booking> getAllBookings() {
        return parkingService.getAllBookings();
    }
    @GetMapping("/dashboard")
public DashboardResponse getDashboard() {
    return parkingService.getDashboard();
}
@PostMapping("/delete-expired")
public String deleteExpiredBookings() {
    return parkingService.deleteExpiredBookings();
}
}