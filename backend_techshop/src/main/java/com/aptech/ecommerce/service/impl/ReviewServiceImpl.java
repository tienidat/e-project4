package com.aptech.ecommerce.service.impl;

import com.aptech.ecommerce.dto.request.ReviewRequest;
import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.ReviewResponse;
import com.aptech.ecommerce.entity.Product;
import com.aptech.ecommerce.entity.Review;
import com.aptech.ecommerce.entity.User;
import com.aptech.ecommerce.exception.ResourceNotFoundException;
import com.aptech.ecommerce.repository.ProductRepository;
import com.aptech.ecommerce.repository.ReviewRepository;
import com.aptech.ecommerce.repository.UserRepository;
import com.aptech.ecommerce.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional
    public ApiResponse<ReviewResponse> createReview(Long userId, ReviewRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId.toString()));
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", request.getProductId().toString()));

        Review review = new Review();
        review.setUser(user);
        review.setProduct(product);
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        review.setIsApproved(false);

        review = reviewRepository.save(review);

        return ApiResponse.success("Gửi đánh giá thành công. Đánh giá sẽ hiển thị sau khi được duyệt.", ReviewResponse.fromEntity(review));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReviewResponse> getApprovedReviewsByProductId(Long productId) {
        return reviewRepository.findByProductIdAndIsApprovedTrue(productId).stream()
                .map(ReviewResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReviewResponse> getAllReviews(Boolean isApproved, Pageable pageable) {
        if (isApproved != null) {
            return reviewRepository.findByIsApproved(isApproved, pageable).map(ReviewResponse::fromEntity);
        }
        return reviewRepository.findAll(pageable).map(ReviewResponse::fromEntity);
    }

    @Override
    @Transactional
    public ApiResponse<ReviewResponse> approveReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review", "id", id.toString()));
        review.setIsApproved(true);
        review = reviewRepository.save(review);
        updateProductRating(review.getProduct());
        return ApiResponse.success("Đã duyệt đánh giá", ReviewResponse.fromEntity(review));
    }

    @Override
    @Transactional
    public ApiResponse<ReviewResponse> rejectReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review", "id", id.toString()));
        review.setIsApproved(false);
        review = reviewRepository.save(review);
        updateProductRating(review.getProduct());
        return ApiResponse.success("Đã ẩn đánh giá", ReviewResponse.fromEntity(review));
    }

    @Override
    @Transactional
    public ApiResponse<Void> deleteReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review", "id", id.toString()));
        Product product = review.getProduct();
        reviewRepository.delete(review);
        updateProductRating(product);
        return ApiResponse.success("Đã xóa đánh giá", null);
    }

    private void updateProductRating(Product product) {
        List<Review> approvedReviews = reviewRepository.findByProductIdAndIsApprovedTrue(product.getId());
        if (approvedReviews.isEmpty()) {
            product.setRating(BigDecimal.ZERO);
            product.setReviewCount(0);
        } else {
            double avg = approvedReviews.stream().mapToInt(Review::getRating).average().orElse(0);
            product.setRating(BigDecimal.valueOf(avg).setScale(1, RoundingMode.HALF_UP));
            product.setReviewCount(approvedReviews.size());
        }
        productRepository.save(product);
    }
}
