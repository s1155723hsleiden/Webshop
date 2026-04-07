package com.example.backend.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private CustomUser user;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "order_armbands",
        joinColumns = @JoinColumn(name = "order_id"),
        inverseJoinColumns = @JoinColumn(name = "armband_id")
    )
    private List<Armband> armbands;

    private LocalDateTime orderDate;
    private double totalPrice;
    private String status; // e.g., "PENDING", "COMPLETED", "CANCELLED"

    // No-arg constructor for JPA
    public Order() {
    }

    public Order(CustomUser user, List<Armband> armbands, double totalPrice) {
        this.user = user;
        this.armbands = armbands;
        this.totalPrice = totalPrice;
        this.orderDate = LocalDateTime.now();
        this.status = "PENDING";
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public CustomUser getUser() {
        return user;
    }

    public void setUser(CustomUser user) {
        this.user = user;
    }

    public List<Armband> getArmbands() {
        return armbands;
    }

    public void setArmbands(List<Armband> armbands) {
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

