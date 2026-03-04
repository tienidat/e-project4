package com.aptech.ecommerce.service;

import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.UserResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserService {

    Page<UserResponse> getAllUsers(String search, Pageable pageable);

    ApiResponse<UserResponse> getUserById(Long id);

    ApiResponse<UserResponse> updateUserLock(Long id, Boolean isLocked);

    ApiResponse<UserResponse> updateUserRole(Long id, String role);
}
