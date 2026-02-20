package com.petcare.backend.controller;

import com.petcare.backend.entity.Appointment;
import com.petcare.backend.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:3000")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(@RequestBody Appointment appointment) {
        try {
            appointment.setStatus("PENDING");
            appointment.setPaid(false);
            return ResponseEntity.ok(appointmentRepository.save(appointment));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public List<Appointment> getAppointmentsByUser(@PathVariable Long userId) {
        return appointmentRepository.findByOwnerId(userId);
    }

    @GetMapping("/doctor/{vetId}")
    public List<Appointment> getAppointmentsByDoctor(@PathVariable Long vetId) {
        System.out.println("Fetching appointments for Vet ID: " + vetId); // ఇది కన్సోల్‌లో ప్రింట్ అవుతుందో లేదో చూడు
    return appointmentRepository.findByVetId(vetId);
    }

    @PutMapping("/update-status/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Appointment details) {
        return appointmentRepository.findById(id).map(app -> {
            if (details.getStatus() != null) app.setStatus(details.getStatus());
            if (details.getRejectionReason() != null) app.setRejectionReason(details.getRejectionReason());
            if (details.isPaid()) app.setPaid(true);
            return ResponseEntity.ok(appointmentRepository.save(app));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 🔥 ప్రిస్క్రిప్షన్ ఫిక్స్: ఈ మెథడ్ ఉంటేనే 404 ఎర్రర్ రాదు
    @PutMapping("/add-prescription/{id}")
    public ResponseEntity<?> addPrescription(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        String prescriptionText = payload.get("prescription");
        return appointmentRepository.findById(id).map(app -> {
            app.setPrescription(prescriptionText); 
            return ResponseEntity.ok(appointmentRepository.save(app));
        }).orElse(ResponseEntity.notFound().build());
    }
}