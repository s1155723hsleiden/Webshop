package com.example.backend.dao;

import com.example.backend.dto.ArmbandDTO;
import com.example.backend.models.Armband;
import com.example.backend.models.Category;
import jakarta.transaction.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Component
public class ArmbandDAO {

    private final ArmbandRepository armbandRepository;
    private final CategoryRepository categoryRepository;

    public ArmbandDAO(ArmbandRepository repository, CategoryRepository category) {
        this.armbandRepository = repository;
        this.categoryRepository = category;
    }

    public List<Armband> getAllArmbands(){
        return this.armbandRepository.findAll();
    }

    public List<Armband> getAllArmbandsByCategory(long id){
        Optional<List<Armband>> armbands =this.armbandRepository.findByCategoryId(id);

        if (armbands.get().isEmpty()){
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "No tasks found with that category id"
            );
        }

        return armbands.get();
    }

    @Transactional
    public void createArmband(ArmbandDTO armbandDTO){
        Optional<Category> category = this.categoryRepository.findById(armbandDTO.categoryId);
        if (category.isPresent()){
            // TODO VOEG IMAGE EN PRIJS TOE
            Armband armband = new Armband(armbandDTO.name, armbandDTO.description, category.get(), "", 0);
            this.armbandRepository.save(armband);
            return;
        }

        throw new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Category not found"
        );
    }

    @Transactional
    public void createArmband(Armband armband){
        this.categoryRepository.save(armband.getCategory());
        this.armbandRepository.save(armband);
    }

    public void updateArmband(ArmbandDTO armbandDTO, Long id){
        Optional<Armband> armband = this.armbandRepository.findById(id);

        if (armband.isPresent()){
            armband.get().setDescription(armbandDTO.description);
            armband.get().setName(armbandDTO.name);

            this.armbandRepository.save(armband.get());
        }
    }

    public void checkArmband(Long id) {
        this.toggleArmband(id, true);
    }

    public void uncheckArmband(Long id) {
        this.toggleArmband(id, false);
    }

    private void toggleArmband(Long id, boolean value){
        Optional<Armband> armband = this.armbandRepository.findById(id);

        if (armband.isPresent()){
            armband.get().setFinished(value);
            this.armbandRepository.save(armband.get());
        }
    }

    public void deleteById(Long id) {
        this.armbandRepository.deleteById(id);
    }
}
