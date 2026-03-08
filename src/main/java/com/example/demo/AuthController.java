package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.stereotype.Service;
import java.util.Date;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    private final com.example.demo.UserService userService;
    private final JwtService jwtService;

    public AuthController(com.example.demo.UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }



    @PostMapping("/register")
    public User register(@RequestBody Map<String, String> req) {
        String email = req.get("email");
        String password = req.get("password");
        return userService.register(email, password);
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> req) {
        String email = req.get("email");
        String password = req.get("password");

        User user = userService.findByEmail(email);
        if (user == null || !userService.verifyPassword(password, user.getPassword())) {
            throw new RuntimeException("Nieprawidłowe dane logowania");
        }

        String token = jwtService.generateToken(email);
        return Map.of("accessToken", token, "email", email);
    }
}
