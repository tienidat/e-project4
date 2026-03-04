package com.aptech.ecommerce.controller;

import com.aptech.ecommerce.dto.response.ApiResponse;
import com.aptech.ecommerce.util.FileUploadUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/upload")
@RequiredArgsConstructor
public class FileController {

    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    @PostMapping("/image")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadImage(
            @RequestParam("file") MultipartFile file
    ) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error("File không được để trống"));
            }
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error("Chỉ chấp nhận file ảnh"));
            }
            Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
            String fileName = file.getOriginalFilename() != null ? file.getOriginalFilename() : "image.jpg";
            String url = FileUploadUtil.saveFile(uploadPath.toString(), fileName, file);

            Map<String, String> result = new HashMap<>();
            result.put("url", url);
            result.put("fileName", fileName);
            return ResponseEntity.ok(ApiResponse.success("Upload thành công", result));
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.error("Lỗi khi upload file: " + e.getMessage()));
        }
    }
}
