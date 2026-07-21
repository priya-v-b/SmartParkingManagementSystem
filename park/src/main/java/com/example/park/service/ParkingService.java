package com.example.park.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.park.dto.BookingRequest;
import com.example.park.dto.BookingResponse;
import com.example.park.dto.DashboardResponse;
import com.example.park.entity.Booking;
import com.example.park.entity.Slot;
import com.example.park.entity.WaitingQueue;
import com.example.park.repository.BookingRepository;
import com.example.park.repository.SlotRepository;
import com.example.park.repository.WaitingQueueRepository;
import com.example.park.util.QRCodeGenerator;

@Service
public class ParkingService {

    @Autowired
    private SlotRepository slotRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private WaitingQueueRepository waitingQueueRepository;

    // BOOK SLOT
    public BookingResponse bookSlot(BookingRequest request) {
        removeExpiredBookings();

        List<Slot> availableSlots = slotRepository.findByAvailableTrue();

        if (!availableSlots.isEmpty()) {

            Slot slot = availableSlots.get(0);

            slot.setAvailable(false);
            slotRepository.save(slot);

            Booking booking = new Booking();

            booking.setCustomerName(request.getCustomerName());
            booking.setVehicleNumber(request.getVehicleNumber());
            booking.setSlotNumber(slot.getSlotNumber());
booking.setParkingHours(request.getParkingHours());
            booking.setBookingTime(LocalDateTime.now());

            booking.setParkingEndTime(
                    LocalDateTime.now()
                            .plusHours(request.getParkingHours())
            );

            booking.setStatus("BOOKED");

String qrCode = UUID.randomUUID().toString();

booking.setQrCode(qrCode);

String qrImagePath =
        QRCodeGenerator.generateQRCode(qrCode);

booking.setQrImagePath(qrImagePath);
            Booking saved = bookingRepository.save(booking);

           return new BookingResponse(
    saved.getId(),
    saved.getCustomerName(),
    saved.getVehicleNumber(),
    saved.getSlotNumber(),
    saved.getParkingHours(),
    saved.getQrCode(),
    saved.getQrImagePath(),
    saved.getStatus()
);

        } else {

            WaitingQueue waiting = new WaitingQueue();

            waiting.setCustomerName(request.getCustomerName());
            waiting.setVehicleNumber(request.getVehicleNumber());
            waiting.setRequestTime(LocalDateTime.now());

            waitingQueueRepository.save(waiting);

           return new BookingResponse(
    null,
    request.getCustomerName(),
    request.getVehicleNumber(),
    "WAITING",
    request.getParkingHours(),
    null,
    null,
    "WAITING_QUEUE"
);
        }
    }

    // CHECK IN
    public String checkIn(String qrCode) {
        removeExpiredBookings();

        Optional<Booking> bookingOpt =
                bookingRepository.findByQrCode(qrCode);

        if (bookingOpt.isEmpty()) {
            return "Invalid QR Code";
        }

        Booking booking = bookingOpt.get();

        if (LocalDateTime.now().isAfter(booking.getParkingEndTime())) {

    Slot slot = slotRepository.findBySlotNumber(booking.getSlotNumber());

    if (slot != null) {
        slot.setAvailable(true);
        slotRepository.save(slot);
    }

    bookingRepository.delete(booking);

    return "Parking Pass Expired";
}

        booking.setCheckInTime(LocalDateTime.now());
        booking.setStatus("CHECKED_IN");

        bookingRepository.save(booking);

        return "Check-In Successful";
    }

    // CHECK OUT
    public String checkOut(String qrCode) {
removeExpiredBookings();
        Optional<Booking> bookingOpt =
                bookingRepository.findByQrCode(qrCode);

        if (bookingOpt.isEmpty()) {
            return "Invalid QR Code";
        }

        Booking booking = bookingOpt.get();

        if (!"CHECKED_IN".equals(booking.getStatus())) {
            return "Vehicle must check-in before checkout";
        }

        booking.setCheckOutTime(LocalDateTime.now());
        booking.setStatus("CHECKED_OUT");

        bookingRepository.save(booking);

        Slot slot =
                slotRepository.findBySlotNumber(
                        booking.getSlotNumber());

        if (slot != null) {

            slot.setAvailable(true);

            slotRepository.save(slot);
        }

        assignWaitingVehicle();

        return "Check-Out Successful";
    }

    // ASSIGN WAITING VEHICLE
    private void assignWaitingVehicle() {

        List<WaitingQueue> waitingList =
                waitingQueueRepository
                        .findAllByOrderByRequestTimeAsc();

        if (waitingList.isEmpty()) {
            return;
        }

        List<Slot> freeSlots =
                slotRepository.findByAvailableTrue();

        if (freeSlots.isEmpty()) {
            return;
        }

        WaitingQueue nextVehicle = waitingList.get(0);

        Slot slot = freeSlots.get(0);

        slot.setAvailable(false);
        slotRepository.save(slot);

        Booking booking = new Booking();

        booking.setCustomerName(
                nextVehicle.getCustomerName()
        );

        booking.setVehicleNumber(
                nextVehicle.getVehicleNumber()
        );

        booking.setSlotNumber(
                slot.getSlotNumber()
        );

        booking.setBookingTime(
                LocalDateTime.now()
        );

        booking.setParkingEndTime(
                LocalDateTime.now().plusHours(2)
        );

        booking.setStatus("BOOKED");

        String qrCode = UUID.randomUUID().toString();

booking.setQrCode(qrCode);

String qrImagePath =
        QRCodeGenerator.generateQRCode(qrCode);

booking.setQrImagePath(qrImagePath);

        bookingRepository.save(booking);

        waitingQueueRepository.delete(nextVehicle);
    }

    // GET ALL BOOKINGS
    public List<Booking> getAllBookings() {
        removeExpiredBookings();
        return bookingRepository.findAll();
    }

    // DASHBOARD
    public DashboardResponse getDashboard() {
        removeExpiredBookings();

        long totalSlots =
                slotRepository.count();

        long availableSlots =
                slotRepository.countByAvailableTrue();

        long occupiedSlots =
                slotRepository.countByAvailableFalse();

        long waitingVehicles =
                waitingQueueRepository.count();

        return new DashboardResponse(
                totalSlots,
                availableSlots,
                occupiedSlots,
                waitingVehicles
        );
    }
    public String deleteExpiredBookings() {

    List<Booking> bookings = bookingRepository.findAll();

    int count = 0;

    for (Booking booking : bookings) {

        if ("EXPIRED".equals(booking.getStatus())) {

            Slot slot = slotRepository.findBySlotNumber(
                    booking.getSlotNumber());

            if (slot != null) {
                slot.setAvailable(true);
                slotRepository.save(slot);
            }

            bookingRepository.delete(booking);
            count++;
        }
    }

    return count + " expired bookings deleted";
}
public void removeExpiredBookings() {

    List<Booking> bookings = bookingRepository.findAll();

    for (Booking booking : bookings) {

        if ("BOOKED".equals(booking.getStatus())
                && LocalDateTime.now().isAfter(booking.getParkingEndTime())) {

            Slot slot = slotRepository.findBySlotNumber(booking.getSlotNumber());

            if (slot != null) {
                slot.setAvailable(true);
                slotRepository.save(slot);
            }

            bookingRepository.delete(booking);
        }
    }
}

}