package com.petcare.backend.repository;

import com.petcare.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Ee okka line lekapovadam valle neeku AuthController lo error vasthundi
    Optional<User> findByEmail(String email);
}