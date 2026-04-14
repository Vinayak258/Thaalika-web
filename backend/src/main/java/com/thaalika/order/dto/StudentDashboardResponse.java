package com.thaalika.order.dto;

import com.thaalika.subscription.dto.SubscriptionResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentDashboardResponse {
    private List<SubscriptionResponse> activeSubscriptions;
    private List<OrderResponse> recentOrders;
}
