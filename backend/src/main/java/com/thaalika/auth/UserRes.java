package com.thaalika.auth;

import com.thaalika.user.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserRes {
    private Long id;
    private String name;
    private String email;
    private Role role;
}
