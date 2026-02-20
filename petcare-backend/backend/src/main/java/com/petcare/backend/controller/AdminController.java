package com.petcare.backend.controller;

import com.petcare.backend.entity.User;
import com.petcare.backend.entity.Appointment;
import com.petcare.backend.repository.UserRepository;
import com.petcare.backend.repository.AppointmentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    // 1. Pending Doctors ని పొందడానికి
    @GetMapping("/pending-doctors")
    public List<User> getPendingDoctors() {
        return userRepository.findByRoleIgnoreCaseAndApproved("VET", false);
    }

    // 2. Approved Doctors ని పొందడానికి
    @GetMapping("/approved-doctors")
    public List<User> getApprovedDoctors() {
        return userRepository.findByRoleIgnoreCaseAndApproved("VET", true);
    }

    // 3. డాక్టర్‌ని అప్రూవ్ చేయడానికి
    @PutMapping("/approve/{id}")
    public String approveDoctor(@PathVariable Long id) {
        User doctor = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        doctor.setApproved(true);
        userRepository.save(doctor);
        return "Doctor Approved Successfully!";
    }

    // 🔥 4. డాక్టర్‌ని రిజెక్ట్ చేయడానికి (New)
    // అడ్మిన్ డాక్టర్‌ని రిజెక్ట్ చేస్తే ఆ రికార్డ్ డిలీట్ అవుతుంది
    @PutMapping("/reject/{id}")
    public String rejectDoctor(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("Doctor not found");
        }
        userRepository.deleteById(id);
        return "Doctor Rejected and Removed Successfully!";
    }

    // 🔥 5. అపాయింట్‌మెంట్ స్టేటస్ + రీజన్ అప్‌డేట్ (For Doctor Dashboard)
    // డాక్టర్ రిజెక్ట్ చేసినప్పుడు రీజన్ ఇక్కడి నుండే సేవ్ అవుతుంది
    @PutMapping("/update-appointment-status/{id}")
    public ResponseEntity<?> updateAppointmentStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        return appointmentRepository.findById(id).map(app -> {
            app.setStatus(request.get("status")); // ACCEPTED or REJECTED
            if (request.containsKey("reason")) {
                app.setReason(request.get("reason")); // ఇక్కడ Reason సేవ్ అవుతుంది
            }
            return ResponseEntity.ok(appointmentRepository.save(app));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 6. Prescription Update API
    @PutMapping("/add-prescription/{id}")
    public ResponseEntity<?> addPrescription(@PathVariable Long id, @RequestBody String prescription) {
        return appointmentRepository.findById(id).map(app -> {
            app.setPrescription(prescription);
            app.setStatus("COMPLETED"); 
            return ResponseEntity.ok(appointmentRepository.save(app));
        }).orElse(ResponseEntity.notFound().build());
    }
}