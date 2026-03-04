package com.aptech.ecommerce.dto.response;

import com.aptech.ecommerce.entity.Category;
import lombok.Data;

import java.util.List;
import java.util.stream.Collectors;

@Data
public class CategoryResponse {

    private Long id;
    private String name;
    private String slug;
    private String icon;
    private Long productCount;

    public static CategoryResponse fromEntity(Category category) {
        CategoryResponse response = new CategoryResponse();
        response.setId(category.getId());
        response.setName(category.getName());
        response.setSlug(category.getSlug());
        response.setIcon(category.getIcon());
        response.setProductCount(category.getProducts() != null ? (long) category.getProducts().size() : 0);
        return response;
    }
}
