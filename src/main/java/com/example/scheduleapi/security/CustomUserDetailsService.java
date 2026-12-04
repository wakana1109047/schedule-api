package com.example.scheduleapi.security;

import com.example.scheduleapi.repository.UserRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // 1. DBから取得する側はパッケージ名付きで指定する（名前の衝突を防ぐため）
        com.example.scheduleapi.dto.User dtoUser = userRepository.selectUserByUsername(username);

        if (dtoUser == null) {
            throw new UsernameNotFoundException(username);
        }

        // 2. Spring Security 標準の User に詰め替えて返す
        return User.builder()
                .username(dtoUser.getUsername())
                .password(dtoUser.getPassword())
                .roles("USER") // 必要に応じて dtoUser から権限を取得して設定
                .build();
    }
}