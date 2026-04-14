package com.thaalika.admin.service;

import com.thaalika.admin.dto.* ;
import com.thaalika.mess.entity.Mess;
import com.thaalika.mess.repository.MessRepository;
import com.thaalika.order.entity.OrderStatus;
import com.thaalika.order.repository.OrderRepository;
import com.thaalika.subscription.repository.SubscriptionRepository;
import com.thaalika.user.Role;
import com.thaalika.user.User;
import com.thaalika.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final MessRepository messRepository;
    private final OrderRepository orderRepository;
    private final SubscriptionRepository subscriptionRepository;

    public AdminDashboardResponse getDashboardMetrics() {
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0).withNano(0);
        
        return AdminDashboardResponse.builder()
                .totalUsers(userRepository.count())
                .totalStudents(userRepository.countByRole(Role.STUDENT))
                .totalOwners(userRepository.countByRole(Role.OWNER))
                .totalMesses(messRepository.count())
                .activeMesses(messRepository.countByActiveTrue())
                .totalOrders(orderRepository.count())
                .activeSubscriptions(subscriptionRepository.countByActiveTrue())
                .todayOrders(orderRepository.countOrdersFromDate(startOfDay))
                .pendingOrders(orderRepository.countByStatus(OrderStatus.PENDING))
                .build();
    }

    public Page<UserManagementResponse> getUsers(Pageable pageable) {
        return userRepository.findAll(pageable).map(user -> UserManagementResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .active(user.isActive())
                .createdAt(user.getCreatedAt())
                .build());
    }

    public void toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(!user.isActive());
        userRepository.save(user);
    }

    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(false);
        userRepository.save(user);
    }

    public Page<MessModerationResponse> getMesses(Pageable pageable) {
        return messRepository.findAll(pageable).map(mess -> MessModerationResponse.builder()
                .id(mess.getId())
                .ownerName(mess.getOwner().getName())
                .ownerEmail(mess.getOwner().getEmail())
                .name(mess.getName())
                .address(mess.getAddress())
                .type(mess.getType())
                .open(mess.isOpen())
                .active(mess.isActive())
                .createdAt(mess.getCreatedAt())
                .build());
    }

    public void toggleMessStatus(Long messId) {
        Mess mess = messRepository.findById(messId)
                .orElseThrow(() -> new RuntimeException("Mess not found"));
        mess.setActive(!mess.isActive());
        messRepository.save(mess);
    }

    public GrowthAnalyticsResponse getGrowthAnalytics() {
        Pageable top5 = PageRequest.of(0, 5);
        List<Object[]> popularMesses = messRepository.findTopMessesByOrderCount(top5);
        List<Object[]> popularPlans = subscriptionRepository.findTopMealPlans(top5);

        List<GrowthAnalyticsResponse.TopEntity> topMesses = popularMesses.stream()
                .map(obj -> GrowthAnalyticsResponse.TopEntity.builder()
                        .name((String) obj[0])
                        .count((Long) obj[1])
                        .build())
                .collect(Collectors.toList());

        List<GrowthAnalyticsResponse.TopEntity> topPlans = popularPlans.stream()
                .map(obj -> GrowthAnalyticsResponse.TopEntity.builder()
                        .name(obj[0].toString())
                        .count((Long) obj[1])
                        .build())
                .collect(Collectors.toList());

        return GrowthAnalyticsResponse.builder()
                .activeUsersLast7Days(userRepository.countByRole(Role.STUDENT))
                .topMesses(topMesses)
                .topMealPlans(topPlans)
                .build();
    }

    public RevenueAnalyticsResponse getRevenueAnalytics() {
        Pageable top5 = PageRequest.of(0, 5);
        Double totalRev = orderRepository.sumTotalRevenue();
        if (totalRev == null) totalRev = 0.0;

        List<Object[]> profitableMesses = messRepository.findMostProfitableMesses(top5);

        List<RevenueAnalyticsResponse.ProfitableMess> mostProfitable = profitableMesses.stream()
                .map(obj -> RevenueAnalyticsResponse.ProfitableMess.builder()
                        .messName((String) obj[0])
                        .revenue((Double) obj[1])
                        .build())
                .collect(Collectors.toList());

        return RevenueAnalyticsResponse.builder()
                .totalRevenue(totalRev)
                .dailyRevenue(totalRev * 0.1) // Simplification 
                .weeklyRevenue(totalRev * 0.7) // Simplification
                .mostProfitableMesses(mostProfitable)
                .build();
    }
}
