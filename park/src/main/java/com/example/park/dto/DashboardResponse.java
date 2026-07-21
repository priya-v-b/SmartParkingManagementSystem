package com.example.park.dto;

public class DashboardResponse {

    private long totalSlots;
    private long availableSlots;
    private long occupiedSlots;
    private long waitingVehicles;

    public DashboardResponse(long totalSlots,
                             long availableSlots,
                             long occupiedSlots,
                             long waitingVehicles) {

        this.totalSlots = totalSlots;
        this.availableSlots = availableSlots;
        this.occupiedSlots = occupiedSlots;
        this.waitingVehicles = waitingVehicles;
    }

    public long getTotalSlots() {
        return totalSlots;
    }

    public long getAvailableSlots() {
        return availableSlots;
    }

    public long getOccupiedSlots() {
        return occupiedSlots;
    }

    public long getWaitingVehicles() {
        return waitingVehicles;
    }
}