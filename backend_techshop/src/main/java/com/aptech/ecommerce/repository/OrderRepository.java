package com.aptech.ecommerce.repository;

import com.aptech.ecommerce.entity.Order;
import com.aptech.ecommerce.entity.Order.OrderStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    Page<Order> findByUserId(Long userId, Pageable pageable);

    @Query("""
    SELECT o FROM Order o
    WHERE (:status IS NULL OR o.status = :status)
    AND (
        :search IS NULL OR
        LOWER(o.orderCode) LIKE LOWER(CONCAT('%', :search, '%')) OR
        LOWER(o.shippingName) LIKE LOWER(CONCAT('%', :search, '%')) OR
        o.shippingPhone LIKE CONCAT('%', :search, '%')
        )
    """)
    Page<Order> searchOrders(
            @Param("status") OrderStatus status,
            @Param("search") String search,
            Pageable pageable
    );
}
