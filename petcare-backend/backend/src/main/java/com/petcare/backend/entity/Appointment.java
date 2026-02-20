package com.petcare.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "appointments")
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(length = 2000) // లేదా @Column(columnDefinition = "TEXT") అని ఇవ్వండి
    private String prescription;
    @Column(name = "fee", nullable = false)
    private Double fee = 500.0;
    
    @Column(name = "owner_id")
    private Long ownerId;

    @Column(name = "pet_id")
    private Long petId;
    
    @Column(name = "vet_id")
    private Long vetId;   

    private String petName;
    private String vetName;
    private String date;
    private String timeSlot;
    private String reason;  
    private String petHistory;
    private String status;    
    private boolean paid = false; 
    private String rejectionReason;

    public Appointment() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Double getFee() { return fee; }
    public void setFee(Double fee) { this.fee = fee; }
    public Long getOwnerId() { return ownerId; }
    public void setOwnerId(Long ownerId) { this.ownerId = ownerId; }
    public Long getPetId() { return petId; }
    public void setPetId(Long petId) { this.petId = petId; }
    public Long getVetId() { return vetId; }
    public void setVetId(Long vetId) { this.vetId = vetId; }
    public String getPetName() { return petName; }
    public void setPetName(String petName) { this.petName = petName; }
    public String getVetName() { return vetName; }
    public void setVetName(String vetName) { this.vetName = vetName; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public String getPetHistory() { return petHistory; }
    public void setPetHistory(String petHistory) { this.petHistory = petHistory; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public boolean isPaid() { return paid; }
    public void setPaid(boolean paid) { this.paid = paid; }
    public String getRejectionReason() { return rejectionReason; }
    public void setRejectionReason(String rejectionReason) { this.rejectionReason = rejectionReason; }
    public String getPrescription() { return prescription; }
public void setPrescription(String prescription) { this.prescription = prescription; }}