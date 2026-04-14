package com.thaalika.subscription.controller;

import com.thaalika.subscription.dto.SubscriptionRequest;
import com.thaalika.subscription.dto.SubscriptionResponse;
import com.thaalika.subscription.service.SubscriptionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student/subscription")
@RequiredArgsConstructor
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    @PostMapping
    public ResponseEntity<SubscriptionResponse> createSubscription(Authentication authentication, @Valid @RequestBody SubscriptionRequest request) {
        return ResponseEntity.ok(subscriptionService.createSubscription(authentication.getName(), request));
    }

    @GetMapping
    public ResponseEntity<List<SubscriptionResponse>> getMySubscriptions(Authentication authentication) {
        return ResponseEntity.ok(subscriptionService.getMySubscriptions(authentication.getName()));
    }

    @PatchMapping("/{id}/pause")
    public ResponseEntity<SubscriptionResponse> pauseSubscription(Authentication authentication, @PathVariable Long id) {
        return ResponseEntity.ok(subscriptionService.togglePause(authentication.getName(), id, true));
    }

    @PatchMapping("/{id}/resume")
    public ResponseEntity<SubscriptionResponse> resumeSubscription(Authentication authentication, @PathVariable Long id) {
        return ResponseEntity.ok(subscriptionService.togglePause(authentication.getName(), id, false));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubscription(Authentication authentication, @PathVariable Long id) {
        subscriptionService.deleteSubscription(authentication.getName(), id);
        return ResponseEntity.ok().build();
    }
}
