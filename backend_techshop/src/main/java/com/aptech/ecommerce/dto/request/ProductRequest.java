package com.aptech.ecommerce.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
public class ProductRequest {

    @NotBlank(message = "Tên sản phẩm không được để trống")
    private String name;

    @NotNull(message = "Giá không được để trống")
    @DecimalMin(value = "0", message = "Giá phải lớn hơn 0")
    private BigDecimal price;

    private BigDecimal originalPrice;

    private String image;

    private List<String> images;

    private Long categoryId;
    private String categorySlug;  // 'phone' | 'laptop' - dùng khi categoryId chưa có

    @NotBlank(message = "Thương hiệu không được để trống")
    private String brand;

    private Map<String, Object> specs;

    private String description;

    @Min(0)
    private Integer inStock = 0;

    private Boolean isNew = true;

    private Boolean isBestSeller = false;
}
