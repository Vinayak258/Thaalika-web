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
public class GrowthAnalyticsResponse {
    private List<DailyMetric> dailyOrders;
    private List<DailyMetric> weeklyOrders;
    private List<TopEntity> topMesses;
    private List<TopEntity> topMealPlans;
    private long activeUsersLast7Days;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DailyMetric {
        private String date;
        private long count;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TopEntity {
        private String name;
        private long count;
    }
}
