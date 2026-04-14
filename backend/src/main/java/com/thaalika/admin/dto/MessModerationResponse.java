package com.thaalika.admin.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.thaalika.mess.entity.MessType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MessModerationResponse {
    private Long id;
    private String ownerName;
    private String ownerEmail;
    private String name;
    private String address;
    private MessType type;
    @JsonProperty("isOpen")
    private boolean open;
    private boolean active;
    private LocalDateTime createdAt;
}
