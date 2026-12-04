package com.example.ecommerce.controller;

import com.example.ecommerce.dto.OrderRequest;
import com.example.ecommerce.dto.OrderResponse;
import com.example.ecommerce.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Any logged-in user
    @PostMapping
    public OrderResponse placeOrder(Authentication authentication,
                                    @Valid @RequestBody OrderRequest request) {
        return orderService.placeOrder(authentication.getName(), request);
    }

    // Any logged-in user: only their own orders
    @GetMapping("/my")
    public List<OrderResponse> myOrders(Authentication authentication) {
        return orderService.getMyOrders(authentication.getName());
    }

    // Admin only
    @GetMapping
    public List<OrderResponse> allOrders() {
        return orderService.getAllOrders();
    }

    // Admin only
    @PutMapping("/{id}/status")
    public OrderResponse updateStatus(@PathVariable Long id, @RequestParam String status) {
        return orderService.updateStatus(id, status);
    }
}
