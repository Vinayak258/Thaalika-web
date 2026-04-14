package com.thaalika.mess.service;

import com.thaalika.mess.dto.MessRequest;
import com.thaalika.mess.dto.MessResponse;
import com.thaalika.mess.entity.Mess;
import com.thaalika.mess.repository.MessRepository;
import com.thaalika.user.User;
import com.thaalika.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MessService {

    private final MessRepository messRepository;
    private final UserRepository userRepository;

    public MessResponse createOrUpdateMess(String ownerEmail, MessRequest request) {
        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        Mess mess = messRepository.findByOwnerId(owner.getId()).orElse(
                Mess.builder()
                        .owner(owner)
                        .active(true)
                        .open(true)
                        .build()
        );

        mess.setName(request.getName());
        mess.setAddress(request.getAddress());
        mess.setType(request.getType());

        Mess savedMess = messRepository.save(mess);
        return mapToResponse(savedMess);
    }

    public MessResponse getMyMess(String ownerEmail) {
        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        Mess mess = messRepository.findByOwnerId(owner.getId())
                .orElseThrow(() -> new RuntimeException("Mess profile not created yet"));

        return mapToResponse(mess);
    }

    public MessResponse toggleMessOpenStatus(String ownerEmail) {
        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        Mess mess = messRepository.findByOwnerId(owner.getId())
                .orElseThrow(() -> new RuntimeException("Mess profile not created yet"));

        mess.setOpen(!mess.isOpen());
        return mapToResponse(messRepository.save(mess));
    }

    private MessResponse mapToResponse(Mess mess) {
        return MessResponse.builder()
                .id(mess.getId())
                .name(mess.getName())
                .address(mess.getAddress())
                .type(mess.getType())
                .open(mess.isOpen())
                .active(mess.isActive())
                .createdAt(mess.getCreatedAt())
                .build();
    }
}
