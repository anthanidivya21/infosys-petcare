package com.petcare.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "pets")
public class Pet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String breed;
    private int age;
    private double weight;
    private String favFood;
    private String history;
    private Long ownerId;

    // ఇక్కడ మ్యాన్యువల్‌గా రాయడం వల్ల 'cannot find symbol' ఎర్రర్ రాదు
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getBreed() { return breed; }
    public void setBreed(String breed) { this.breed = breed; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public double getWeight() { return weight; }
    public void setWeight(double weight) { this.weight = weight; }

    public String getFavFood() { return favFood; }
    public void setFavFood(String favFood) { this.favFood = favFood; }

    public String getHistory() { return history; }
    public void setHistory(String history) { this.history = history; }

    public Long getOwnerId() { return ownerId; }
    public void setOwnerId(Long ownerId) { this.ownerId = ownerId; }
}