package com.aptech.ecommerce.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {

    @NotEmpty(message = "Đơn hàng phải có ít nhất 1 sản phẩm")
    @Valid
    private List<OrderItemRequest> items;

    @NotNull
    @Valid
    private ShippingInfoRequest shippingInfo;

    @NotBlank(message = "Phương thức thanh toán không được để trống")
    private String paymentMethod = "cod";  // cod | momo

    @Data
    public static class OrderItemRequest {
        @NotNull(message = "Product ID không được để trống")
        private Long productId;

        @NotNull(message = "Số lượng không được để trống")
        private Integer quantity;
    }

    @Data
    public static class ShippingInfoRequest {
        @NotBlank(message = "Họ tên không được để trống")
        private String name;

        @NotBlank(message = "Số điện thoại không được để trống")
        private String phone;

        @NotBlank(message = "Email không được để trống")
        private String email;

        @NotBlank(message = "Địa chỉ không được để trống")
        private String address;

        private String note;
    }
}
