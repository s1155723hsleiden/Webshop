package com.example.backend.dao;

import com.example.backend.models.Armband;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

//maps the task class to the database using the Long type as default of ID's
@Repository
public interface ArmbandRepository extends JpaRepository<Armband, Long> {

    Optional<List<Armband>> findByCategoryId(long id);
}
