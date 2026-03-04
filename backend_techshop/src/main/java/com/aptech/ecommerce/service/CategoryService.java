package com.aptech.ecommerce.service;

import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.CategoryResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface CategoryService {

    List<CategoryResponse> getAllCategories();

    ApiResponse<CategoryResponse> getCategoryById(Long id);

    ApiResponse<CategoryResponse> createCategory(String name, String slug, String icon);

    ApiResponse<CategoryResponse> updateCategory(Long id, String name, String slug, String icon);

    ApiResponse<Void> deleteCategory(Long id);
}
