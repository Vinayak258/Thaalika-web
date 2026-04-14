package com.thaalika.mess.dto;

import com.thaalika.mess.entity.MessType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class MessRequest {
    @NotBlank(message = "Mess name is required")
    private String name;

    @NotBlank(message = "Address is required")
    private String address;

    @NotNull(message = "Mess type is required")
    private MessType type;
}
