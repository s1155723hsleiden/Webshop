package com.example.backend.controller;

import com.example.backend.config.JWTUtil;
import com.example.backend.dao.OrderDAO;
import com.example.backend.dao.UserRepository;
import com.example.backend.dto.CreateOrderDTO;
import com.example.backend.dto.OrderDTO;
import com.example.backend.models.CustomUser;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/order")
public class OrderController {

    private final OrderDAO orderDAO;
    private final UserRepository userRepository;
    private final JWTUtil jwtUtil;

    public OrderController(OrderDAO orderDAO, UserRepository userRepository, JWTUtil jwtUtil) {
        this.orderDAO = orderDAO;
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody CreateOrderDTO createOrderDTO) {
        try {
            orderDAO.createOrder(createOrderDTO.getUserId(), createOrderDTO.getArmbandIds(), createOrderDTO.getTotalPrice());

            // Maak een JSON-object
            Map<String, String> response = new HashMap<>();
            response.put("message", "Order created successfully");

            return ResponseEntity.ok(response); // Stuurt {"message": "Order created successfully"}
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // Get all orders (Admin only)
    @GetMapping("/all")
    public ResponseEntity<List<OrderDTO>> getAllOrders() {
        return ResponseEntity.ok(orderDAO.getAllOrders());
    }

    // Get orders for the current logged-in user
    @GetMapping("/my-orders")
    public ResponseEntity<List<OrderDTO>> getMyOrders(@RequestHeader(value = "Authorization", required = false) String token) {
        if (token == null || token.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        try {
            // Extract email from JWT token
            String email = jwtUtil.validateTokenAndRetrieveSubject(token.replace("Bearer ", ""));
            CustomUser user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            List<OrderDTO> orders = orderDAO.getOrdersByUserId(user.getId());
            return ResponseEntity.ok(orders);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Get a single order by ID
    @GetMapping("/{id}")
    public ResponseEntity<OrderDTO> getOrderById(@PathVariable Long id) {
        try {
            OrderDTO order = orderDAO.getOrderById(id);
            return ResponseEntity.ok(order);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Get orders by user ID
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<OrderDTO>> getOrdersByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(orderDAO.getOrdersByUserId(userId));
    }

    // Update order status
    @PutMapping("/{id}/status")
    public ResponseEntity<String> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        try {
            orderDAO.updateOrderStatus(id, status);
            return ResponseEntity.ok("Order status updated to: " + status);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Delete an order
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteOrder(@PathVariable Long id) {
        try {
            orderDAO.deleteOrder(id);
            return ResponseEntity.ok("Order deleted successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
