package com.aptech.ecommerce.service;

import com.aptech.ecommerce.dto.request.ReviewRequest;
import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.ReviewResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ReviewService {

    ApiResponse<ReviewResponse> createReview(Long userId, ReviewRequest request);

    List<ReviewResponse> getApprovedReviewsByProductId(Long productId);

    Page<ReviewResponse> getAllReviews(Boolean isApproved, Pageable pageable);

    ApiResponse<ReviewResponse> approveReview(Long id);

    ApiResponse<ReviewResponse> rejectReview(Long id);

    ApiResponse<Void> deleteReview(Long id);
}
