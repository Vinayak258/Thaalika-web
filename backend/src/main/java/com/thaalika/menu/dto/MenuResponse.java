package com.thaalika.menu.dto;

import com.thaalika.menu.entity.MealType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MenuResponse {
    private Long id;
    private Long messId;
    private String itemName;
    private String description;
    private Double price;
    private MealType mealType;
    private boolean available;
    private LocalDateTime createdAt;
}
