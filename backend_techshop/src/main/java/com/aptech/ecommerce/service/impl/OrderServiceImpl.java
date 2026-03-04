package com.aptech.ecommerce.service.impl;

import com.aptech.ecommerce.dto.request.OrderRequest;
import com.aptech.ecommerce.dto.response.OrderResponse;
import com.aptech.ecommerce.entity.*;
import com.aptech.ecommerce.exception.ResourceNotFoundException;
import com.aptech.ecommerce.repository.*;
import com.aptech.ecommerce.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional
    public com.aptech.ecommerce.dto.response.ApiResponse<OrderResponse> createOrder(Long userId, OrderRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId.toString()));

        Order order = new Order();
        order.setOrderCode("ORD-" + System.currentTimeMillis());
        order.setUser(user);
        order.setShippingName(request.getShippingInfo().getName());
        order.setShippingPhone(request.getShippingInfo().getPhone());
        order.setShippingEmail(request.getShippingInfo().getEmail());
        order.setShippingAddress(request.getShippingInfo().getAddress());
        order.setShippingNote(request.getShippingInfo().getNote());
        order.setPaymentMethod(request.getPaymentMethod());
        order.setStatus(Order.OrderStatus.PENDING);

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderDetail> orderDetails = new ArrayList<>();

        for (OrderRequest.OrderItemRequest itemReq : request.getItems()) {
            Product product = productRepository.findById(itemReq.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product", "id", itemReq.getProductId().toString()));

            if (product.getInStock() < itemReq.getQuantity()) {
                return com.aptech.ecommerce.dto.response.ApiResponse.error("Sản phẩm " + product.getName() + " không đủ số lượng");
            }

            OrderDetail detail = new OrderDetail();
            detail.setOrder(order);
            detail.setProduct(product);
            detail.setQuantity(itemReq.getQuantity());
            detail.setPrice(product.getPrice());
            orderDetails.add(detail);

            BigDecimal itemTotal = product.getPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity()));
            totalAmount = totalAmount.add(itemTotal);

            product.setInStock(product.getInStock() - itemReq.getQuantity());
            product.setSold(product.getSold() + itemReq.getQuantity());
        }

        order.setTotalAmount(totalAmount);
        order.setOrderDetails(orderDetails);
        order = orderRepository.save(order);

        return com.aptech.ecommerce.dto.response.ApiResponse.success("Đặt hàng thành công", OrderResponse.fromEntity(order));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<OrderResponse> getOrdersByUserId(Long userId, Pageable pageable) {
        return orderRepository.findByUserId(userId, pageable).map(OrderResponse::fromEntity);
    }

    @Override
    @Transactional(readOnly = true)
    public com.aptech.ecommerce.dto.response.ApiResponse<OrderResponse> getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", id.toString()));
        return com.aptech.ecommerce.dto.response.ApiResponse.success(OrderResponse.fromEntity(order));
    }

    @Override
    @Transactional
    public com.aptech.ecommerce.dto.response.ApiResponse<OrderResponse> updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", id.toString()));
        order.setStatus(Order.OrderStatus.valueOf(status));
        order = orderRepository.save(order);
        return com.aptech.ecommerce.dto.response.ApiResponse.success("Cập nhật trạng thái thành công", OrderResponse.fromEntity(order));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<OrderResponse> getAllOrders(String status, String search, Pageable pageable) {
        Order.OrderStatus orderStatus = null;
        if (status != null && !status.isEmpty() && !"all".equalsIgnoreCase(status)) {
            try {
                orderStatus = Order.OrderStatus.valueOf(status.toUpperCase());
            } catch (IllegalArgumentException ignored) {}
        }
        String searchTerm = (search != null && !search.trim().isEmpty()) ? search.trim() : null;
        if (orderStatus == null && searchTerm == null) {
            return orderRepository.findAll(pageable).map(OrderResponse::fromEntity);
        }
        return orderRepository.searchOrders(orderStatus, searchTerm, pageable).map(OrderResponse::fromEntity);
    }
}
