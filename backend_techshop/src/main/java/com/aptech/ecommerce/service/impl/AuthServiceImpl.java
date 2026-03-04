package com.aptech.ecommerce.service.impl;

import com.aptech.ecommerce.dto.request.LoginRequest;
import com.aptech.ecommerce.dto.request.RegisterRequest;
import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.AuthResponse;
import com.aptech.ecommerce.entity.Role;
import com.aptech.ecommerce.entity.Role.RoleName;
import com.aptech.ecommerce.entity.User;
import com.aptech.ecommerce.exception.ResourceNotFoundException;
import com.aptech.ecommerce.repository.RoleRepository;
import com.aptech.ecommerce.repository.UserRepository;
import com.aptech.ecommerce.service.AuthService;
import com.aptech.ecommerce.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    @Override
    public ApiResponse<AuthResponse> login(LoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            User user = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

            String token = jwtUtil.generateToken(userDetails);
            AuthResponse response = AuthResponse.builder()
                    .token(token)
                    .type("Bearer")
                    .id(user.getId())
                    .name(user.getName())
                    .email(user.getEmail())
                    .phone(user.getPhone())
                    .address(user.getAddress())
                    .role(user.getRole().getName().name())
                    .build();

            return ApiResponse.success("Đăng nhập thành công", response);
        } catch (Exception e) {
            return ApiResponse.error("Email hoặc mật khẩu không chính xác");
        }
    }

    @Override
    public ApiResponse<AuthResponse> register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ApiResponse.error("Email đã được sử dụng");
        }

        Role userRole = roleRepository.findByName(RoleName.USER)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "name", "USER"));

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress() != null ? request.getAddress() : "");
        user.setRole(userRole);
        user.setIsLocked(false);

        user = userRepository.save(user);

        String token = jwtUtil.createToken(user.getEmail());
        AuthResponse response = AuthResponse.builder()
                .token(token)
                .type("Bearer")
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .address(user.getAddress())
                .role(user.getRole().getName().name())
                .build();

        return ApiResponse.success("Đăng ký thành công", response);
    }
}
