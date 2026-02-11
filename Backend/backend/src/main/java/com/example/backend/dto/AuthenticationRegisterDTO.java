package com.example.backend.dto;

public class AuthenticationRegisterDTO {
    public String email;
    public String password;
    public String firstName;
    public String lastName;
    public String zipCode;
    public String address;
    public String city;
    public String country;

    public AuthenticationRegisterDTO(String email, String password, String firstName, String lastName, String zipCode,
                                     String address, String city, String country) {
        this.email = email;
        this.password = password;
        this.firstName = firstName;
        this.lastName = lastName;
        this.zipCode = zipCode;
        this.address = address;
        this.city = city;
        this.country = country;
    }
}
