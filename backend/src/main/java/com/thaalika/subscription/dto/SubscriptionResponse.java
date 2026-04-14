package com.thaalika.subscription.dto;

import com.thaalika.subscription.entity.PlanType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubscriptionResponse {
    private Long id;
    private Long messId;
    private String messName;
    private PlanType planType;
    private LocalDate startDate;
    private LocalDate renewalDate;
    private boolean active;
    private boolean paused;
}
