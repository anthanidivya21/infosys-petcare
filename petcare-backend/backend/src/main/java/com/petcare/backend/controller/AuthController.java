package com.petcare.backend.controller;

import com.petcare.backend.entity.User;
import com.petcare.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @ModelAttribute User user, 
            @RequestParam(value = "certificateFile", required = false) MultipartFile file) {
        
        if (userRepository.findByEmail(user.getEmail()) != null) {
            return ResponseEntity.badRequest().body("Email already registered!");
        }

        // Role Logic
        if ("OWNER".equalsIgnoreCase(user.getRole())) {
            user.setApproved(true);
        } else {
            user.setApproved(false);
        }

        // --- File Upload Logic ---
        if (file != null && !file.isEmpty()) {
            try {
                String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
                Path uploadPath = Paths.get("uploads");
                
                if (!Files.exists(uploadPath)) {
                    Files.createDirectories(uploadPath);
                }

                Files.copy(file.getInputStream(), uploadPath.resolve(fileName), StandardCopyOption.REPLACE_EXISTING);
                user.setCertificate(fileName); // DB లో ఫైల్ పేరును సేవ్ చేస్తున్నాం
            } catch (Exception e) {
                return ResponseEntity.internalServerError().body("Error saving file: " + e.getMessage());
            }
        }

        userRepository.save(user);
        return ResponseEntity.ok("Registration successful!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        User foundUser = userRepository.findByEmail(user.getEmail());
        if (foundUser != null && foundUser.getPassword().equals(user.getPassword())) {
            if (foundUser.isApproved()) return ResponseEntity.ok(foundUser);
            return ResponseEntity.status(403).body("Wait for Admin Approval!");
        }
        return ResponseEntity.status(401).body("Invalid login!");
    }

    @GetMapping("/pending-vets")
    public List<User> getPendingVets() {
        return userRepository.findAll().stream()
                .filter(u -> "VET".equalsIgnoreCase(u.getRole()) && !u.isApproved())
                .collect(Collectors.toList());
    }

    @PostMapping("/approve/{id}")
    public String approveDoctor(@PathVariable Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setApproved(true);
        userRepository.save(user);
        return "Doctor approved successfully!";
    }
}