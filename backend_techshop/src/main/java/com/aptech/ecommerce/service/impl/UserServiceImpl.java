package com.aptech.ecommerce.service.impl;

import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.UserResponse;
import com.aptech.ecommerce.entity.Role;
import com.aptech.ecommerce.entity.Role.RoleName;
import com.aptech.ecommerce.entity.User;
import com.aptech.ecommerce.exception.ResourceNotFoundException;
import com.aptech.ecommerce.repository.RoleRepository;
import com.aptech.ecommerce.repository.UserRepository;
import com.aptech.ecommerce.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<UserResponse> getAllUsers(String search, Pageable pageable) {
        if (search != null && !search.trim().isEmpty()) {
            return userRepository.searchUsers(search.trim(), pageable)
                    .map(UserResponse::fromEntity);
        }
        return userRepository.findAll(pageable).map(UserResponse::fromEntity);
    }

    @Override
    @Transactional(readOnly = true)
    public ApiResponse<UserResponse> getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id.toString()));
        return ApiResponse.success(UserResponse.fromEntity(user));
    }

    @Override
    @Transactional
    public ApiResponse<UserResponse> updateUserLock(Long id, Boolean isLocked) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id.toString()));
        user.setIsLocked(isLocked);
        user = userRepository.save(user);
        return ApiResponse.success(isLocked ? "Đã khóa tài khoản" : "Đã mở khóa tài khoản", UserResponse.fromEntity(user));
    }

    @Override
    @Transactional
    public ApiResponse<UserResponse> updateUserRole(Long id, String role) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id.toString()));
        RoleName roleName = "admin".equalsIgnoreCase(role) ? RoleName.ADMIN : RoleName.USER;
        Role newRole = roleRepository.findByName(roleName)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "name", role));
        user.setRole(newRole);
        user = userRepository.save(user);
        return ApiResponse.success("Đã cập nhật quyền người dùng", UserResponse.fromEntity(user));
    }
}
