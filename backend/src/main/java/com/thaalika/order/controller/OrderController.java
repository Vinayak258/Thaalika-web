package com.thaalika.order.controller;

import com.thaalika.order.dto.CreateOrderRequest;
import com.thaalika.order.dto.OrderResponse;
import com.thaalika.order.dto.StudentDashboardResponse;
import com.thaalika.order.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @GetMapping("/dashboard")
    public ResponseEntity<StudentDashboardResponse> getDashboard(Authentication authentication) {
        return ResponseEntity.ok(orderService.getStudentDashboard(authentication.getName()));
    }

    @PostMapping("/orders")
    public ResponseEntity<OrderResponse> createOrder(Authentication authentication, @Valid @RequestBody CreateOrderRequest request) {
        return ResponseEntity.ok(orderService.createOrder(authentication.getName(), request));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<OrderResponse>> getOrderHistory(Authentication authentication) {
        return ResponseEntity.ok(orderService.getOrderHistory(authentication.getName()));
    }

    @PatchMapping("/orders/{id}/cancel")
    public ResponseEntity<OrderResponse> cancelOrder(Authentication authentication, @PathVariable Long id) {
        return ResponseEntity.ok(orderService.cancelOrder(authentication.getName(), id));
    }
}
