package com.example.backend.dto;

import java.util.List;

public class CreateOrderDTO {
    private Long userId;
    private List<Long> armbandIds;
    private double totalPrice;

    // Constructor
    public CreateOrderDTO() {
    }

    public CreateOrderDTO(Long userId, List<Long> armbandIds, double totalPrice) {
        this.userId = userId;
        this.armbandIds = armbandIds;
        this.totalPrice = totalPrice;
    }

    // Getters and Setters
    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public List<Long> getArmbandIds() {
        return armbandIds;
    }

    public void setArmbandIds(List<Long> armbandIds) {
        this.armbandIds = armbandIds;
    }

    public double getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(double totalPrice) {
        this.totalPrice = totalPrice;
    }
}

