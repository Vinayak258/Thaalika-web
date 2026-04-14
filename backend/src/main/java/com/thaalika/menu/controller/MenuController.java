package com.thaalika.menu.controller;

import com.thaalika.menu.dto.MenuRequest;
import com.thaalika.menu.dto.MenuResponse;
import com.thaalika.menu.service.MenuService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/owner/menu")
@RequiredArgsConstructor
public class MenuController {

    private final MenuService menuService;

    @PostMapping
    public ResponseEntity<MenuResponse> createMenuItem(Authentication authentication, @Valid @RequestBody MenuRequest request) {
        return ResponseEntity.ok(menuService.createMenuItem(authentication.getName(), request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MenuResponse> updateMenuItem(Authentication authentication, @PathVariable Long id, @Valid @RequestBody MenuRequest request) {
        return ResponseEntity.ok(menuService.updateMenuItem(authentication.getName(), id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMenuItem(Authentication authentication, @PathVariable Long id) {
        menuService.deleteMenuItem(authentication.getName(), id);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public ResponseEntity<List<MenuResponse>> getMyMenu(Authentication authentication) {
        return ResponseEntity.ok(menuService.getMyMenu(authentication.getName()));
    }

    @PatchMapping("/{id}/availability")
    public ResponseEntity<MenuResponse> toggleAvailability(Authentication authentication, @PathVariable Long id) {
        return ResponseEntity.ok(menuService.toggleAvailability(authentication.getName(), id));
    }
}
