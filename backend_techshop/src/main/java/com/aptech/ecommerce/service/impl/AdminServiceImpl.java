package com.aptech.ecommerce.service.impl;

import com.aptech.ecommerce.dto.response.OrderResponse;
import com.aptech.ecommerce.dto.response.ProductResponse;
import com.aptech.ecommerce.entity.Order;
import com.aptech.ecommerce.repository.OrderRepository;
import com.aptech.ecommerce.repository.ProductRepository;
import com.aptech.ecommerce.repository.UserRepository;
import com.aptech.ecommerce.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProducts", productRepository.count());
        stats.put("totalOrders", orderRepository.count());
        stats.put("totalUsers", userRepository.count());

        BigDecimal totalRevenue = orderRepository.findAll().stream()
                .filter(o -> Order.OrderStatus.COMPLETED.equals(o.getStatus()))
                .map(Order::getTotalAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        stats.put("totalRevenue", totalRevenue);

        return stats;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getMonthlyRevenue(int months) {
        List<Map<String, Object>> result = new ArrayList<>();

        for (int i = months - 1; i >= 0; i--) {
            YearMonth yearMonth = YearMonth.now().minusMonths(i);
            LocalDateTime start = yearMonth.atDay(1).atStartOfDay();
            LocalDateTime end = yearMonth.atEndOfMonth().atTime(23, 59, 59);

            BigDecimal revenue = orderRepository.findAll().stream()
                    .filter(o -> Order.OrderStatus.COMPLETED.equals(o.getStatus()))
                    .map(o -> {
                        LocalDateTime created = o.getCreatedAt();
                        if (created == null) {
                            created = o.getUpdatedAt();
                        }
                        if (created == null) {
                            created = LocalDateTime.now();
                        }
                        return new AbstractMap.SimpleEntry<>(created, o.getTotalAmount());
                    })
                    .filter(entry -> {
                        LocalDateTime created = entry.getKey();
                        return !created.isBefore(start) && !created.isAfter(end);
                    })
                    .map(AbstractMap.SimpleEntry::getValue)
                    .filter(Objects::nonNull)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            Map<String, Object> monthData = new HashMap<>();
            monthData.put("month", "T" + yearMonth.getMonthValue());
            monthData.put("revenue", revenue);
            result.add(monthData);
        }
        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductResponse> getTopSellingProducts(int limit) {
        return productRepository.findAll(Sort.by(Sort.Direction.DESC, "sold"))
                .stream()
                .limit(limit)
                .map(ProductResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<OrderResponse> getRecentOrders(int limit) {
        return orderRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"))
                .stream()
                .limit(limit)
                .map(OrderResponse::fromEntity)
                .collect(Collectors.toList());
    }
}
