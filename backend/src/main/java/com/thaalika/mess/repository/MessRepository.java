package com.thaalika.mess.repository;

import com.thaalika.mess.entity.Mess;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.Optional;

public interface MessRepository extends JpaRepository<Mess, Long> {
    Optional<Mess> findByOwnerId(Long ownerId);
    boolean existsByOwnerId(Long ownerId);

    long countByActiveTrue();
    
    @Query("SELECT m.name, COUNT(o) FROM Order o JOIN o.mess m GROUP BY m.name ORDER BY COUNT(o) DESC")
    List<Object[]> findTopMessesByOrderCount(Pageable pageable);
    
    @Query("SELECT m.name, SUM(o.totalAmount) FROM Order o JOIN o.mess m WHERE o.status != 'CANCELLED' GROUP BY m.name ORDER BY SUM(o.totalAmount) DESC")
    List<Object[]> findMostProfitableMesses(Pageable pageable);
}
