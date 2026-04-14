package com.thaalika.menu.service;

import com.thaalika.menu.dto.MenuRequest;
import com.thaalika.menu.dto.MenuResponse;
import com.thaalika.menu.entity.MenuItem;
import com.thaalika.menu.repository.MenuRepository;
import com.thaalika.mess.entity.Mess;
import com.thaalika.mess.repository.MessRepository;
import com.thaalika.user.User;
import com.thaalika.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MenuService {

    private final MenuRepository menuRepository;
    private final MessRepository messRepository;
    private final UserRepository userRepository;

    private Mess validateAndGetOwnerMess(String ownerEmail) {
        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        return messRepository.findByOwnerId(owner.getId())
                .orElseThrow(() -> new RuntimeException("Mess profile not created yet"));
    }

    public MenuResponse createMenuItem(String ownerEmail, MenuRequest request) {
        Mess mess = validateAndGetOwnerMess(ownerEmail);

        MenuItem item = MenuItem.builder()
                .mess(mess)
                .itemName(request.getItemName())
                .description(request.getDescription())
                .price(request.getPrice())
                .mealType(request.getMealType())
                .available(true)
                .build();

        return mapToResponse(menuRepository.save(item));
    }

    public MenuResponse updateMenuItem(String ownerEmail, Long menuId, MenuRequest request) {
        Mess mess = validateAndGetOwnerMess(ownerEmail);

        MenuItem item = menuRepository.findById(menuId)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));

        if (!item.getMess().getId().equals(mess.getId())) {
            throw new RuntimeException("Unauthorized: Menu item belongs to another mess");
        }

        item.setItemName(request.getItemName());
        item.setDescription(request.getDescription());
        item.setPrice(request.getPrice());
        item.setMealType(request.getMealType());

        return mapToResponse(menuRepository.save(item));
    }

    public void deleteMenuItem(String ownerEmail, Long menuId) {
        Mess mess = validateAndGetOwnerMess(ownerEmail);

        MenuItem item = menuRepository.findById(menuId)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));

        if (!item.getMess().getId().equals(mess.getId())) {
            throw new RuntimeException("Unauthorized: Menu item belongs to another mess");
        }

        menuRepository.delete(item);
    }

    public List<MenuResponse> getMyMenu(String ownerEmail) {
        Mess mess = validateAndGetOwnerMess(ownerEmail);

        return menuRepository.findByMessId(mess.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public MenuResponse toggleAvailability(String ownerEmail, Long menuId) {
        Mess mess = validateAndGetOwnerMess(ownerEmail);

        MenuItem item = menuRepository.findById(menuId)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));

        if (!item.getMess().getId().equals(mess.getId())) {
            throw new RuntimeException("Unauthorized: Menu item belongs to another mess");
        }

        item.setAvailable(!item.isAvailable());
        return mapToResponse(menuRepository.save(item));
    }

    private MenuResponse mapToResponse(MenuItem item) {
        return MenuResponse.builder()
                .id(item.getId())
                .messId(item.getMess().getId())
                .itemName(item.getItemName())
                .description(item.getDescription())
                .price(item.getPrice())
                .mealType(item.getMealType())
                .available(item.isAvailable())
                .createdAt(item.getCreatedAt())
                .build();
    }
}
