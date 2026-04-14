package com.thaalika.order.service;

import com.thaalika.menu.entity.MenuItem;
import com.thaalika.menu.repository.MenuRepository;
import com.thaalika.mess.entity.Mess;
import com.thaalika.mess.repository.MessRepository;
import com.thaalika.order.dto.CreateOrderRequest;
import com.thaalika.order.dto.OrderResponse;
import com.thaalika.order.dto.StudentDashboardResponse;
import com.thaalika.order.entity.Order;
import com.thaalika.order.entity.OrderItem;
import com.thaalika.order.entity.OrderStatus;
import com.thaalika.order.repository.OrderRepository;
import com.thaalika.subscription.dto.SubscriptionResponse;
import com.thaalika.subscription.service.SubscriptionService;
import com.thaalika.user.User;
import com.thaalika.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final MessRepository messRepository;
    private final MenuRepository menuRepository;
    private final SubscriptionService subscriptionService;

    @Transactional
    public OrderResponse createOrder(String studentEmail, CreateOrderRequest request) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Mess mess = messRepository.findById(request.getMessId())
                .orElseThrow(() -> new RuntimeException("Mess not found"));

        if (!mess.isActive() || !mess.isOpen()) {
            throw new RuntimeException("Mess is currently offline or closed");
        }

        Order order = Order.builder()
                .student(student)
                .mess(mess)
                .status(OrderStatus.PENDING)
                .build();

        double totalAmount = 0.0;

        List<OrderItem> items = request.getItems().stream().map(reqItem -> {
            MenuItem menuItem = menuRepository.findById(reqItem.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu item not found"));

            if (!menuItem.isAvailable() || !menuItem.getMess().getId().equals(mess.getId())) {
                throw new RuntimeException("Item is unavailable or does not belong to this mess");
            }

            return OrderItem.builder()
                    .order(order)
                    .menuItem(menuItem)
                    .quantity(reqItem.getQuantity())
                    .itemPrice(menuItem.getPrice())
                    .build();
        }).collect(Collectors.toList());

        for (OrderItem item : items) {
            totalAmount += item.getItemPrice() * item.getQuantity();
        }

        order.setItems(items);
        order.setTotalAmount(totalAmount);

        return mapToResponse(orderRepository.save(order));
    }

    public List<OrderResponse> getOrderHistory(String studentEmail) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return orderRepository.findByStudentIdOrderByCreatedAtDesc(student.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public OrderResponse cancelOrder(String studentEmail, Long orderId) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getStudent().getId().equals(student.getId())) {
            throw new RuntimeException("Unauthorized: You cannot cancel this order");
        }

        if (order.getStatus() != OrderStatus.PENDING) {
            throw new RuntimeException("Only PENDING orders can be cancelled");
        }

        order.setStatus(OrderStatus.CANCELLED);
        return mapToResponse(orderRepository.save(order));
    }

    public StudentDashboardResponse getStudentDashboard(String studentEmail) {
        List<OrderResponse> recentOrders = getOrderHistory(studentEmail);
        List<SubscriptionResponse> activeSubscriptions = subscriptionService.getMySubscriptions(studentEmail);

        return StudentDashboardResponse.builder()
                .recentOrders(recentOrders)
                .activeSubscriptions(activeSubscriptions)
                .build();
    }

    private OrderResponse mapToResponse(Order order) {
        List<OrderResponse.OrderItemResponse> itemResponses = order.getItems().stream()
                .map(item -> OrderResponse.OrderItemResponse.builder()
                        .menuItemId(item.getMenuItem().getId())
                        .itemName(item.getMenuItem().getItemName())
                        .quantity(item.getQuantity())
                        .itemPrice(item.getItemPrice())
                        .build())
                .collect(Collectors.toList());

        return OrderResponse.builder()
                .id(order.getId())
                .messId(order.getMess().getId())
                .messName(order.getMess().getName())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .items(itemResponses)
                .build();
    }
}
