package com.aptech.ecommerce.dto.response;

import com.aptech.ecommerce.entity.User;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String address;
    private String role;
    private Boolean isLocked;
    private LocalDateTime createdAt;

    public static UserResponse fromEntity(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setPhone(user.getPhone());
        response.setAddress(user.getAddress());
        response.setRole(user.getRole().getName().name().toLowerCase());
        response.setIsLocked(user.getIsLocked());
        response.setCreatedAt(user.getCreatedAt());
        return response;
    }
}
