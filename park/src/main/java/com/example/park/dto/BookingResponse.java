package com.example.park.dto;

public class BookingResponse {

    private Long bookingId;
    private String customerName;
    private String vehicleNumber;
    private String slotNumber;
    private Integer parkingHours;
    private String qrCode;
    private String qrImagePath;
    private String status;

    public BookingResponse() {
    }

    public BookingResponse(
            Long bookingId,
            String customerName,
            String vehicleNumber,
            String slotNumber,
            Integer parkingHours,
            String qrCode,
            String qrImagePath,
            
            String status) {

        this.bookingId = bookingId;
        this.customerName = customerName;
        this.vehicleNumber = vehicleNumber;
        this.slotNumber = slotNumber;
        this.parkingHours = parkingHours;
        this.qrCode = qrCode;
        this.qrImagePath = qrImagePath;
        this.status = status;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getVehicleNumber() {
        return vehicleNumber;
    }

    public void setVehicleNumber(String vehicleNumber) {
        this.vehicleNumber = vehicleNumber;
    }

    public String getSlotNumber() {
        return slotNumber;
    }

    public void setSlotNumber(String slotNumber) {
        this.slotNumber = slotNumber;
    }

    public Integer getParkingHours() {
        return parkingHours;
    }

    public void setParkingHours(Integer parkingHours) {
        this.parkingHours = parkingHours;
    }

    public String getQrCode() {
        return qrCode;
    }

    public void setQrCode(String qrCode) {
        this.qrCode = qrCode;
    }

    public String getQrImagePath() {
        return qrImagePath;
    }

    public void setQrImagePath(String qrImagePath) {
        this.qrImagePath = qrImagePath;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}