package com.aptech.ecommerce.service;

import com.aptech.ecommerce.dto.request.ProductRequest;
import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.ProductResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProductService {

    Page<ProductResponse> getAllProducts(String categorySlug, String search, Pageable pageable);

    ApiResponse<ProductResponse> getProductById(Long id);

    ApiResponse<ProductResponse> createProduct(ProductRequest request);

    ApiResponse<ProductResponse> updateProduct(Long id, ProductRequest request);

    ApiResponse<Void> deleteProduct(Long id);

    ApiResponse<ProductResponse> updateProductStock(Long id, Integer inStock);
}
