package com.example.backend.controller;

import com.example.backend.config.JWTUtil;
import com.example.backend.dao.UserRepository;
import com.example.backend.dto.UserDTO;
import com.example.backend.models.CustomUser;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/users")
public class UserController {

    private final UserRepository userRepository;
    private final JWTUtil jwtUtil;

    public UserController(UserRepository userRepository, JWTUtil jwtUtil) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping("/me")
    public ResponseEntity<UserDTO> getCurrentUser(@RequestHeader(value = "Authorization", required = false) String token) {
        if (token == null || token.isEmpty() || !token.startsWith("Bearer ")) {
            return ResponseEntity.status(401).build();
        }

        try {
            // Extract email from JWT token
            String email = jwtUtil.validateTokenAndRetrieveSubject(token.replace("Bearer ", ""));

            // Find user by email
            CustomUser user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            // Convert to UserDTO (without password)
            UserDTO userDTO = new UserDTO(
                    user.getId(),
                    user.getEmail(),
                    user.getFirstName(),
                    user.getLastName(),
                    user.getAddress(),
                    user.getZipCode(),
                    user.getCity(),
                    user.getCountry()
            );

            return ResponseEntity.ok(userDTO);

        } catch (Exception e) {
            return ResponseEntity.status(401).build();
        }
    }
}
