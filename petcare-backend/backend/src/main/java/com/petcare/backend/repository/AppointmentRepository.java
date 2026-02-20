package com.petcare.backend.repository;

import com.petcare.backend.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    // Entity లో 'ownerId' అని ఉంది కాబట్టి ఇక్కడ findByOwnerId అని ఉండాలి
   @Query("SELECT a FROM Appointment a WHERE a.ownerId = :ownerId")
    List<Appointment> findByOwnerId(@Param("ownerId") Long ownerId);
    
    List<Appointment> findByVetId(Long vetId);
}