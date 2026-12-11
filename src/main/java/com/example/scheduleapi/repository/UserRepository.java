package com.example.scheduleapi.repository;

import com.example.scheduleapi.dto.User;
import com.example.scheduleapi.mapper.UserMapper;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepository {
    private final UserMapper userMapper;

    public UserRepository(UserMapper userMapper) {
        this.userMapper = userMapper;
    }

    public User selectUserByUsername(String username){
        return userMapper.selectUserByUsername(username);
    }
    public void insertUser(String username, String password){
        userMapper.insertUser(username,password);
    }
}
