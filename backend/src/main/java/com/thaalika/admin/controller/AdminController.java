package com.thaalika.admin.controller;

import com.thaalika.admin.dto.*;
import com.thaalika.admin.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboardMetrics());
    }

    @GetMapping("/analytics/growth")
    public ResponseEntity<GrowthAnalyticsResponse> getGrowthAnalytics() {
        return ResponseEntity.ok(adminService.getGrowthAnalytics());
    }

    @GetMapping("/analytics/revenue")
    public ResponseEntity<RevenueAnalyticsResponse> getRevenueAnalytics() {
        return ResponseEntity.ok(adminService.getRevenueAnalytics());
    }

    @GetMapping("/users")
    public ResponseEntity<Page<UserManagementResponse>> getUsers(@RequestParam(defaultValue = "0") int page,
                                                                 @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(adminService.getUsers(PageRequest.of(page, size)));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<Void> toggleUserStatus(@PathVariable Long id) {
        adminService.toggleUserStatus(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/messes")
    public ResponseEntity<Page<MessModerationResponse>> getMesses(@RequestParam(defaultValue = "0") int page,
                                                                  @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(adminService.getMesses(PageRequest.of(page, size)));
    }

    @PatchMapping("/messes/{id}/toggle")
    public ResponseEntity<Void> toggleMessStatus(@PathVariable Long id) {
        adminService.toggleMessStatus(id);
        return ResponseEntity.ok().build();
    }
}
