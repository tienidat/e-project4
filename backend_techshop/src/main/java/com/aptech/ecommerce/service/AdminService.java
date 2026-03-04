package com.aptech.ecommerce.service;

import com.aptech.ecommerce.dto.response.OrderResponse;
import com.aptech.ecommerce.dto.response.ProductResponse;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public interface AdminService {

    Map<String, Object> getDashboardStats();

    List<Map<String, Object>> getMonthlyRevenue(int months);

    List<ProductResponse> getTopSellingProducts(int limit);

    List<OrderResponse> getRecentOrders(int limit);
}
