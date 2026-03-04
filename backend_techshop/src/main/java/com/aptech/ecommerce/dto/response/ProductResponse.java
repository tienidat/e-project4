package com.aptech.ecommerce.dto.response;

import com.aptech.ecommerce.entity.Product;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProductResponse {

    private Long id;
    private String name;
    private BigDecimal price;
    private BigDecimal originalPrice;
    private String image;
    private List<String> images;
    private CategoryResponse category;
    private String categorySlug;  // For frontend: 'phone' | 'laptop'
    private String brand;
    private Map<String, Object> specs;
    private String description;
    private BigDecimal rating;
    private Integer reviewCount;
    private Integer sold;
    private Integer inStock;
    private Boolean isNew;
    private Boolean isBestSeller;
    private LocalDateTime createdAt;

    public static ProductResponse fromEntity(Product product) {
        ProductResponse response = new ProductResponse();
        response.setId(product.getId());
        response.setName(product.getName());
        response.setPrice(product.getPrice());
        response.setOriginalPrice(product.getOriginalPrice());
        response.setImage(product.getImage());
        response.setBrand(product.getBrand());
        response.setSpecs(product.getSpecs());
        response.setDescription(product.getDescription());
        response.setRating(product.getRating());
        response.setReviewCount(product.getReviewCount());
        response.setSold(product.getSold());
        response.setInStock(product.getInStock());
        response.setIsNew(product.getIsNew());
        response.setIsBestSeller(product.getIsBestSeller());
        response.setCreatedAt(product.getCreatedAt());
        if (product.getCategory() != null) {
            response.setCategory(CategoryResponse.fromEntity(product.getCategory()));
            response.setCategorySlug(product.getCategory().getSlug());
        }
        if (product.getImages() != null && !product.getImages().isEmpty()) {
            response.setImages(java.util.Arrays.asList(product.getImages().split(",")));
        }
        return response;
    }
}
