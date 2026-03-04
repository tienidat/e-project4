package com.aptech.ecommerce.service;

import com.aptech.ecommerce.dto.request.OrderRequest;
import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.OrderResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface OrderService {

    ApiResponse<OrderResponse> createOrder(Long userId, OrderRequest request);

    Page<OrderResponse> getOrdersByUserId(Long userId, Pageable pageable);

    ApiResponse<OrderResponse> getOrderById(Long id);

    ApiResponse<OrderResponse> updateOrderStatus(Long id, String status);

    Page<OrderResponse> getAllOrders(String status, String search, Pageable pageable);
}
