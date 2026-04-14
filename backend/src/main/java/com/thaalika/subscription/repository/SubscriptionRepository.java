package com.thaalika.subscription.repository;

import com.thaalika.subscription.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.Optional;

public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {
    List<Subscription> findByStudentId(Long studentId);
    Optional<Subscription> findByStudentIdAndMessIdAndActiveTrue(Long studentId, Long messId);

    long countByActiveTrue();
    
    @Query("SELECT s.planType, COUNT(s) FROM Subscription s GROUP BY s.planType ORDER BY COUNT(s) DESC")
    List<Object[]> findTopMealPlans(Pageable pageable);
}
