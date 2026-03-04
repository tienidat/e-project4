package com.aptech.ecommerce.service.impl;

import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.CategoryResponse;
import com.aptech.ecommerce.entity.Category;
import com.aptech.ecommerce.exception.ResourceNotFoundException;
import com.aptech.ecommerce.repository.CategoryRepository;
import com.aptech.ecommerce.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Override
    @Transactional(readOnly = true)
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(CategoryResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ApiResponse<CategoryResponse> getCategoryById(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", id.toString()));
        return ApiResponse.success(CategoryResponse.fromEntity(category));
    }

    @Override
    @Transactional
    public ApiResponse<CategoryResponse> createCategory(String name, String slug, String icon) {
        if (categoryRepository.existsBySlug(slug)) {
            return ApiResponse.error("Slug đã tồn tại");
        }
        Category category = new Category();
        category.setName(name);
        category.setSlug(slug);
        category.setIcon(icon);
        category = categoryRepository.save(category);
        return ApiResponse.success("Tạo danh mục thành công", CategoryResponse.fromEntity(category));
    }

    @Override
    @Transactional
    public ApiResponse<CategoryResponse> updateCategory(Long id, String name, String slug, String icon) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", id.toString()));
        category.setName(name);
        category.setSlug(slug);
        category.setIcon(icon);
        category = categoryRepository.save(category);
        return ApiResponse.success("Cập nhật danh mục thành công", CategoryResponse.fromEntity(category));
    }

    @Override
    @Transactional
    public ApiResponse<Void> deleteCategory(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", id.toString()));
        categoryRepository.delete(category);
        return ApiResponse.success("Xóa danh mục thành công", null);
    }
}
