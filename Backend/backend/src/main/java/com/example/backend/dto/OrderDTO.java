package com.example.backend.dto;

import java.time.LocalDateTime;
import java.util.List;

public class OrderDTO {
    private Long id;
    private UserDTO user;
    private List<ArmbandDTO> armbands;
    private LocalDateTime orderDate;
    private double totalPrice;
    private String status;

    // Constructor
    public OrderDTO(Long id, UserDTO user, List<ArmbandDTO> armbands,
                    LocalDateTime orderDate, double totalPrice, String status) {
        this.id = id;
        this.user = user;
        this.armbands = armbands;
        this.orderDate = orderDate;
        this.totalPrice = totalPrice;
        this.status = status;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public UserDTO getUser() {
        return user;
    }

    public void setUser(UserDTO user) {
        this.user = user;
    }

    public List<ArmbandDTO> getArmbands() {
        return armbands;
    }

    public void setArmbands(List<ArmbandDTO> armbands) {
        this.armbands = armbands;
    }

    public LocalDateTime getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(LocalDateTime orderDate) {
        this.orderDate = orderDate;
    }

    public double getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(double totalPrice) {
        this.totalPrice = totalPrice;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}

