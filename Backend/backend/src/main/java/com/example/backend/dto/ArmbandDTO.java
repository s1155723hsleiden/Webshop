package com.example.backend.dto;

import com.fasterxml.jackson.annotation.JsonAlias;

public class ArmbandDTO {
    public String name;
    public String description;

    @JsonAlias("category_id")
    public long categoryId;

    public ArmbandDTO(String name, String description, long categoryId) {
        this.name = name;
        this.description = description;
        this.categoryId = categoryId;
    }
}
