package com.thaalika.mess.controller;

import com.thaalika.mess.dto.MessRequest;
import com.thaalika.mess.dto.MessResponse;
import com.thaalika.mess.service.MessService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/owner/mess")
@RequiredArgsConstructor
public class MessController {

    private final MessService messService;

    @PostMapping
    public ResponseEntity<MessResponse> createOrUpdateMess(Authentication authentication, @Valid @RequestBody MessRequest request) {
        return ResponseEntity.ok(messService.createOrUpdateMess(authentication.getName(), request));
    }

    @PutMapping
    public ResponseEntity<MessResponse> updateMess(Authentication authentication, @Valid @RequestBody MessRequest request) {
        return ResponseEntity.ok(messService.createOrUpdateMess(authentication.getName(), request));
    }

    @GetMapping
    public ResponseEntity<MessResponse> getMyMess(Authentication authentication) {
        return ResponseEntity.ok(messService.getMyMess(authentication.getName()));
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<MessResponse> toggleMessOpenStatus(Authentication authentication, @PathVariable Long id) {
        return ResponseEntity.ok(messService.toggleMessOpenStatus(authentication.getName()));
    }
}
