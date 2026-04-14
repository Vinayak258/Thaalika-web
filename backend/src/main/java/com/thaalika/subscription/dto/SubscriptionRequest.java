package com.thaalika.subscription.dto;

import com.thaalika.subscription.entity.PlanType;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class SubscriptionRequest {
    @NotNull(message = "Mess ID is required")
    private Long messId;

    @NotNull(message = "Plan type is required")
    private PlanType planType;

    @NotNull(message = "Start date is required")
    @FutureOrPresent(message = "Start date must be today or in the future")
    private LocalDate startDate;
}
