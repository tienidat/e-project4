package com.aptech.ecommerce.controller;

import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.dto.response.OrderResponse;
import com.aptech.ecommerce.dto.response.ProductResponse;
import com.aptech.ecommerce.dto.response.UserResponse;
import com.aptech.ecommerce.service.AdminService;
import com.aptech.ecommerce.service.OrderService;
import com.aptech.ecommerce.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;
    private final OrderService orderService;
    private final UserService userService;

    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/dashboard/revenue")
    public ResponseEntity<List<Map<String, Object>>> getMonthlyRevenue(
            @RequestParam(defaultValue = "6") int months
    ) {
        return ResponseEntity.ok(adminService.getMonthlyRevenue(months));
    }

    @GetMapping("/dashboard/top-products")
    public ResponseEntity<List<ProductResponse>> getTopProducts(
            @RequestParam(defaultValue = "5") int limit
    ) {
        return ResponseEntity.ok(adminService.getTopSellingProducts(limit));
    }

    @GetMapping("/dashboard/recent-orders")
    public ResponseEntity<List<OrderResponse>> getRecentOrders(
            @RequestParam(defaultValue = "5") int limit
    ) {
        return ResponseEntity.ok(adminService.getRecentOrders(limit));
    }

    @GetMapping("/orders")
    public ResponseEntity<Page<OrderResponse>> getAllOrders(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(orderService.getAllOrders(status, search, pageable));
    }

    @PatchMapping("/orders/{id}/status")
    public ResponseEntity<ApiResponse<OrderResponse>> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body
    ) {
        String status = body.get("status");
        return ResponseEntity.ok(orderService.updateOrderStatus(id, status));
    }

    @GetMapping("/users")
    public ResponseEntity<Page<UserResponse>> getAllUsers(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(userService.getAllUsers(search, pageable));
    }

    @PatchMapping("/users/{id}/lock")
    public ResponseEntity<ApiResponse<UserResponse>> updateUserLock(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> body
    ) {
        Boolean isLocked = body.get("isLocked");
        return ResponseEntity.ok(userService.updateUserLock(id, isLocked));
    }

    @PatchMapping("/users/{id}/role")
    public ResponseEntity<ApiResponse<UserResponse>> updateUserRole(
            @PathVariable Long id,
            @RequestBody Map<String, String> body
    ) {
        String role = body.get("role");
        return ResponseEntity.ok(userService.updateUserRole(id, role));
    }
}
