package com.aptech.ecommerce.dto.response;

import com.aptech.ecommerce.entity.Order;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Data
public class OrderResponse {

    private Long id;
    private String orderCode;
    private Long userId;
    private ShippingInfo shippingInfo;
    private String shippingName;
    private String shippingPhone;
    private String shippingEmail;
    private String shippingAddress;
    private String shippingNote;
    private BigDecimal totalAmount;
    private BigDecimal total;

    @Data
    public static class ShippingInfo {
        private String name;
        private String phone;
        private String email;
        private String address;
        private String note;
    }
    private String status;
    private String paymentMethod;
    private LocalDateTime createdAt;
    private List<OrderItemResponse> items;

    @Data
    public static class OrderItemResponse {
        private ProductResponse product;
        private Integer quantity;
        private BigDecimal price;
    }

    public static OrderResponse fromEntity(Order order) {
        OrderResponse response = new OrderResponse();
        response.setId(order.getId());
        response.setOrderCode(order.getOrderCode());
        if (order.getUser() != null) {
            response.setUserId(order.getUser().getId());
        }
        ShippingInfo shippingInfo = new ShippingInfo();
        shippingInfo.setName(order.getShippingName());
        shippingInfo.setPhone(order.getShippingPhone());
        shippingInfo.setEmail(order.getShippingEmail());
        shippingInfo.setAddress(order.getShippingAddress());
        shippingInfo.setNote(order.getShippingNote());
        response.setShippingInfo(shippingInfo);
        response.setShippingName(order.getShippingName());
        response.setShippingPhone(order.getShippingPhone());
        response.setShippingEmail(order.getShippingEmail());
        response.setShippingAddress(order.getShippingAddress());
        response.setShippingNote(order.getShippingNote());
        if (order.getTotalAmount() != null) {
            response.setTotalAmount(order.getTotalAmount());
            response.setTotal(order.getTotalAmount());
        } else {
            response.setTotalAmount(BigDecimal.ZERO);
            response.setTotal(BigDecimal.ZERO);
        }
        if (order.getStatus() != null) {
            response.setStatus(order.getStatus().name().toLowerCase());
        } else {
            response.setStatus("pending");
        }
        response.setPaymentMethod(order.getPaymentMethod() != null ? order.getPaymentMethod() : "cod");
        response.setCreatedAt(order.getCreatedAt());
        if (order.getOrderDetails() != null) {
            response.setItems(order.getOrderDetails().stream()
                    .map(od -> {
                        OrderItemResponse item = new OrderItemResponse();
                        item.setProduct(ProductResponse.fromEntity(od.getProduct()));
                        item.setQuantity(od.getQuantity());
                        item.setPrice(od.getPrice());
                        return item;
                    })
                    .collect(Collectors.toList()));
        }
        return response;
    }
}
