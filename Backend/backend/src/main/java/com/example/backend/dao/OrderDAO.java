package com.example.backend.dao;

import com.example.backend.dto.ArmbandDTO;
import com.example.backend.dto.OrderDTO;
import com.example.backend.dto.UserDTO;
import com.example.backend.models.Armband;
import com.example.backend.models.CustomUser;
import com.example.backend.models.Order;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class OrderDAO {
    private final OrderRepository orderRepository;
    private final ArmbandRepository armbandRepository;
    private final UserRepository userRepository;

    public OrderDAO(OrderRepository orderRepository, ArmbandRepository armbandRepository, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.armbandRepository = armbandRepository;
        this.userRepository = userRepository;
    }

    // Create a new order
    public Order createOrder(Long userId, List<Long> armbandIds, double totalPrice) {
        CustomUser user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        List<Armband> armbands = new ArrayList<>();
        for (Long armbandId : armbandIds) {
            Armband armband = armbandRepository.findById(armbandId)
                    .orElseThrow(() -> new RuntimeException("Armband not found with id: " + armbandId));
            armbands.add(armband);
        }

        Order order = new Order(user, armbands, totalPrice);
        return orderRepository.save(order);
    }

    // Get all orders
    public List<OrderDTO> getAllOrders() {
        return orderRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Get orders by user ID
    public List<OrderDTO> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Get a single order by ID
    public OrderDTO getOrderById(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));
        return convertToDTO(order);
    }

    // Update order status
    public void updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));
        order.setStatus(status);
        orderRepository.save(order);
    }

    // Delete order
    public void deleteOrder(Long orderId) {
        if (!orderRepository.existsById(orderId)) {
            throw new RuntimeException("Order not found with id: " + orderId);
        }
        orderRepository.deleteById(orderId);
    }

    // Convert Order to OrderDTO
    private OrderDTO convertToDTO(Order order) {
        UserDTO userDTO = new UserDTO(
                order.getUser().getId(),
                order.getUser().getEmail(),
                order.getUser().getFirstName(),
                order.getUser().getLastName(),
                order.getUser().getAddress(),
                order.getUser().getZipCode(),
                order.getUser().getCity(),
                order.getUser().getCountry()
        );

        List<ArmbandDTO> armbandDTOs = order.getArmbands().stream()
                .map(armband -> new ArmbandDTO(armband.getName(), armband.getDescription(), armband.getCategory().getId()))
                .collect(Collectors.toList());

        return new OrderDTO(
                order.getId(),
                userDTO,
                armbandDTOs,
                order.getOrderDate(),
                order.getTotalPrice(),
                order.getStatus()
        );
    }
}

