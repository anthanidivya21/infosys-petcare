package com.petcare.backend.controller;

import com.petcare.backend.entity.Pet;
import com.petcare.backend.repository.PetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/pets")
public class PetController {

    @Autowired
    private PetRepository petRepository;

    @PostMapping("/add")
    public ResponseEntity<?> addPet(@RequestBody Pet pet) {
        try {
            if (pet.getOwnerId() == null) {
                return ResponseEntity.badRequest().body("Owner ID missing!");
            }
            return new ResponseEntity<>(petRepository.save(pet), HttpStatus.CREATED);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/user/{ownerId}")
    public ResponseEntity<List<Pet>> getPetsByOwner(@PathVariable Long ownerId) {
        return ResponseEntity.ok(petRepository.findByOwnerId(ownerId));
    }

    @PutMapping("/update")
    public ResponseEntity<?> updatePet(@RequestBody Pet petDetails) {
        return petRepository.findById(petDetails.getId())
                .map(pet -> {
                    pet.setName(petDetails.getName());
                    pet.setBreed(petDetails.getBreed());
                    pet.setAge(petDetails.getAge());
                    pet.setWeight(petDetails.getWeight());
                    pet.setFavFood(petDetails.getFavFood());
                    pet.setHistory(petDetails.getHistory());
                    return ResponseEntity.ok(petRepository.save(pet));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deletePet(@PathVariable Long id) {
        try {
            petRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}