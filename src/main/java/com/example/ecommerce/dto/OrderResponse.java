package com.example.ecommerce.dto;

import java.time.LocalDateTime;
import java.util.List;

public record OrderResponse(Long id, LocalDateTime orderDate, String status,
                            double totalAmount, String customerEmail,
                            List<OrderItemResponse> items) {
}
