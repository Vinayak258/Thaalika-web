package com.thaalika.subscription.service;

import com.thaalika.mess.entity.Mess;
import com.thaalika.mess.repository.MessRepository;
import com.thaalika.subscription.dto.SubscriptionRequest;
import com.thaalika.subscription.dto.SubscriptionResponse;
import com.thaalika.subscription.entity.Subscription;
import com.thaalika.subscription.repository.SubscriptionRepository;
import com.thaalika.user.User;
import com.thaalika.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final UserRepository userRepository;
    private final MessRepository messRepository;

    public SubscriptionResponse createSubscription(String studentEmail, SubscriptionRequest request) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Mess mess = messRepository.findById(request.getMessId())
                .orElseThrow(() -> new RuntimeException("Mess not found"));

        Optional<Subscription> existingPlan = subscriptionRepository.findByStudentIdAndMessIdAndActiveTrue(student.getId(), mess.getId());
        if (existingPlan.isPresent()) {
            throw new RuntimeException("You already have an active subscription for this mess");
        }

        LocalDate renewalDate = calculateRenewalDate(request.getStartDate(), request.getPlanType().name());

        Subscription subscription = Subscription.builder()
                .student(student)
                .mess(mess)
                .planType(request.getPlanType())
                .startDate(request.getStartDate())
                .renewalDate(renewalDate)
                .active(true)
                .paused(false)
                .build();

        return mapToResponse(subscriptionRepository.save(subscription));
    }

    public List<SubscriptionResponse> getMySubscriptions(String studentEmail) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return subscriptionRepository.findByStudentId(student.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public SubscriptionResponse togglePause(String studentEmail, Long id, boolean pause) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Subscription subscription = subscriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));

        if (!subscription.getStudent().getId().equals(student.getId())) {
            throw new RuntimeException("Unauthorized to modify this subscription");
        }

        subscription.setPaused(pause);
        return mapToResponse(subscriptionRepository.save(subscription));
    }

    public void deleteSubscription(String studentEmail, Long id) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Subscription subscription = subscriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Subscription not found"));

        if (!subscription.getStudent().getId().equals(student.getId())) {
            throw new RuntimeException("Unauthorized to delete this subscription");
        }

        subscription.setActive(false);
        subscriptionRepository.save(subscription);
    }

    private LocalDate calculateRenewalDate(LocalDate start, String planType) {
        if (planType.equals("MONTHLY_COMBO")) {
            return start.plusMonths(1);
        } else if (planType.equals("WEEKEND")) {
            return start.plusWeeks(1); // Standardizing weekend mapping
        }
        return start.plusWeeks(1); // LUNCH/DINNER defaults to weekly
    }

    private SubscriptionResponse mapToResponse(Subscription sub) {
        return SubscriptionResponse.builder()
                .id(sub.getId())
                .messId(sub.getMess().getId())
                .messName(sub.getMess().getName())
                .planType(sub.getPlanType())
                .startDate(sub.getStartDate())
                .renewalDate(sub.getRenewalDate())
                .active(sub.isActive())
                .paused(sub.isPaused())
                .build();
    }
}
