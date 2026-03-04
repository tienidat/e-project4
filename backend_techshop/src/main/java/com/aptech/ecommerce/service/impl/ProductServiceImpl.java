package com.aptech.ecommerce.service.impl;

import com.aptech.ecommerce.dto.request.ProductRequest;
import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.ProductResponse;
import com.aptech.ecommerce.entity.Category;
import com.aptech.ecommerce.entity.Product;
import com.aptech.ecommerce.exception.ResourceNotFoundException;
import com.aptech.ecommerce.repository.CategoryRepository;
import com.aptech.ecommerce.repository.ProductRepository;
import com.aptech.ecommerce.service.ProductService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    @Transactional(readOnly = true)
    public Page<ProductResponse> getAllProducts(String categorySlug, String search, Pageable pageable) {
        String catSlug = (categorySlug != null && !categorySlug.isEmpty()) ? categorySlug : null;
        String searchTerm = (search != null && !search.isEmpty()) ? search.trim() : null;
        return productRepository.searchProducts(catSlug, searchTerm, pageable)
                .map(ProductResponse::fromEntity);
    }

    @Override
    @Transactional(readOnly = true)
    public ApiResponse<ProductResponse> getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        return ApiResponse.success(ProductResponse.fromEntity(product));
    }

    @Override
    @Transactional
    public ApiResponse<ProductResponse> createProduct(ProductRequest request) {
        Category category = resolveCategory(request);
        Product product = mapToProduct(request, new Product(), category);
        product = productRepository.save(product);
        return ApiResponse.success("Tạo sản phẩm thành công", ProductResponse.fromEntity(product));
    }

    @Override
    @Transactional
    public ApiResponse<ProductResponse> updateProduct(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        Category category = resolveCategory(request);
        product = mapToProduct(request, product, category);
        product = productRepository.save(product);
        return ApiResponse.success("Cập nhật sản phẩm thành công", ProductResponse.fromEntity(product));
    }

    @Override
    @Transactional
    public ApiResponse<Void> deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        productRepository.delete(product);
        return ApiResponse.success("Xóa sản phẩm thành công", null);
    }

    @Override
    @Transactional
    public ApiResponse<ProductResponse> updateProductStock(Long id, Integer inStock) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id.toString()));
        product.setInStock(inStock != null ? Math.max(0, inStock) : 0);
        product = productRepository.save(product);
        return ApiResponse.success("Cập nhật kho thành công", ProductResponse.fromEntity(product));
    }

    private Category resolveCategory(ProductRequest request) {
        if (request.getCategoryId() != null) {
            return categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId().toString()));
        }
        if (request.getCategorySlug() != null && !request.getCategorySlug().isEmpty()) {
            return categoryRepository.findBySlug(request.getCategorySlug())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "slug", request.getCategorySlug()));
        }
        throw new IllegalArgumentException("Cần categoryId hoặc categorySlug");
    }

    private Product mapToProduct(ProductRequest request, Product product, Category category) {
        product.setName(request.getName());
        product.setPrice(request.getPrice());
        product.setOriginalPrice(request.getOriginalPrice());
        product.setImage(request.getImage());
        product.setCategory(category);
        product.setBrand(request.getBrand());
        product.setSpecs(request.getSpecs());
        product.setDescription(request.getDescription());
        product.setInStock(request.getInStock() != null ? request.getInStock() : 0);
        product.setIsNew(request.getIsNew() != null ? request.getIsNew() : true);
        product.setIsBestSeller(request.getIsBestSeller() != null ? request.getIsBestSeller() : false);

        if (request.getImages() != null && !request.getImages().isEmpty()) {
            product.setImages(String.join(",", request.getImages()));
        }
        return product;
    }
}
