package com.thaalika.admin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminDashboardResponse {
    private long totalUsers;
    private long totalStudents;
    private long totalOwners;
    private long totalMesses;
    private long activeMesses;
    private long totalOrders;
    private long activeSubscriptions;
    private long todayOrders;
    private long pendingOrders;
}
