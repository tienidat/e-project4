package com.aptech.ecommerce.service;

import com.aptech.ecommerce.dto.request.LoginRequest;
import com.aptech.ecommerce.dto.request.RegisterRequest;
import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.AuthResponse;

public interface AuthService {

    ApiResponse<AuthResponse> login(LoginRequest request);

    ApiResponse<AuthResponse> register(RegisterRequest request);
}
