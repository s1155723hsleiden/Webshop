package com.example.backend.controller;

import com.example.backend.dao.ArmbandDAO;
import com.example.backend.dto.ArmbandDTO;
import com.example.backend.models.Armband;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/armband")
public class ArmbandController {

    private final ArmbandDAO armbandDAO;

    public ArmbandController(ArmbandDAO armbandDAO) {
        this.armbandDAO = armbandDAO;
    }

    @GetMapping
    public ResponseEntity<List<Armband>> getAllArmbands(){

        return ResponseEntity.ok(this.armbandDAO.getAllArmbands());
    }

    @GetMapping(params = "categoryId")
    public ResponseEntity<List<Armband>> getArmbandsByCategory(@RequestParam Long categoryId){

        return ResponseEntity.ok(this.armbandDAO.getAllArmbandsByCategory(categoryId));
    }

    @PostMapping
    public ResponseEntity<String> createArmband(@RequestBody ArmbandDTO armbandDTO){
        this.armbandDAO.createArmband(armbandDTO);
        return ResponseEntity.ok("Created a armband");
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updateArmband(@PathVariable Long id, @RequestBody ArmbandDTO armbandDTO){
        this.armbandDAO.updateArmband(armbandDTO, id);

        return ResponseEntity.ok("Updated armband with id" + id);
    }

    @PutMapping("check/{id}")
    public ResponseEntity<String> checkArmband(@PathVariable Long id){
        this.armbandDAO.checkArmband(id);

        return ResponseEntity.ok("Armband checked with id " + id);
    }

    @PutMapping("uncheck/{id}")
    public ResponseEntity<String> uncheckArmband(@PathVariable Long id){
        this.armbandDAO.uncheckArmband(id);

        return ResponseEntity.ok("Armband uncheck with id " + id);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteById(@PathVariable Long id){
        this.armbandDAO.deleteById(id);

        return ResponseEntity.ok("Armband deleted with id " + id);
    }
}
