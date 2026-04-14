package com.thaalika.admin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RevenueAnalyticsResponse {
    private double totalRevenue;
    private double dailyRevenue;
    private double weeklyRevenue;
    private List<ProfitableMess> mostProfitableMesses;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ProfitableMess {
        private String messName;
        private double revenue;
    }
}
