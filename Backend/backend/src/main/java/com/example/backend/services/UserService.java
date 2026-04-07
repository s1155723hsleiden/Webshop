package com.example.backend.services;

import com.example.backend.dao.UserRepository;
import com.example.backend.dto.AuthenticationRegisterDTO;
import com.example.backend.models.CustomUser;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        CustomUser customUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        return new User(
                customUser.getEmail(),
                customUser.getPassword(),
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_USER"))
        );
    }

    public AuthenticationRegisterDTO getUserDetailsByEmail(String email) {
        CustomUser user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));

        return new AuthenticationRegisterDTO(
                user.getEmail(),
                null,
                user.getFirstName(),
                user.getLastName(),
                user.getZipCode(),
                user.getAddress(),
                user.getCity(),
                user.getCountry()
        );
    }
}