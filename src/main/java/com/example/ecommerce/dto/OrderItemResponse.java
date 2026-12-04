package com.example.ecommerce.dto;

public record OrderItemResponse(Long productId, String productName, int quantity, double price) {
}
