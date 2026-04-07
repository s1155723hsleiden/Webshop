package com.example.backend.dto;

public class AuthenticationDTO {
    public String email;
    public String password;
    public String firstName;
    public String lastName;
    public String address;
    public String zipCode;
    public String city;
    public String country;

    public AuthenticationDTO() {
    }

    public AuthenticationDTO(String email, String password,
                             String firstName, String lastName,
                             String address, String zipCode, String city, String country) {
        this.email = email;
        this.password = password;
        this.firstName = firstName;
        this.lastName = lastName;
        this.address = address;
        this.zipCode = zipCode;
        this.city = city;
        this.country = country;
    }
}