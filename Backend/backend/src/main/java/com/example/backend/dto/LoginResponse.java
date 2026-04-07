// Bestand: LoginResponse.java
package com.example.backend.dto;

public class LoginResponse {

    private String email;
    private String token;
    private String firstName;
    private String lastName;
    private String address;
    private String zipCode;
    private String city;
    private String country;

    // Constructor voor alleen email + token (login)
    public LoginResponse(String email, String token) {
        this.email = email;
        this.token = token;
    }

    // Constructor voor alle velden (register)
    public LoginResponse(String email, String token, String firstName, String lastName,
                         String address, String zipCode, String city, String country) {
        this.email = email;
        this.token = token;
        this.firstName = firstName;
        this.lastName = lastName;
        this.address = address;
        this.zipCode = zipCode;
        this.city = city;
        this.country = country;
    }

    // --- Getters ---
    public String getEmail() {
        return email;
    }

    public String getToken() {
        return token;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getAddress() {
        return address;
    }

    public String getZipCode() {
        return zipCode;
    }

    public String getCity() {
        return city;
    }

    public String getCountry() {
        return country;
    }
}