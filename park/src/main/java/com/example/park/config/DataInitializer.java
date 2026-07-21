package com.example.park.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.park.entity.Admin;
import com.example.park.repository.AdminRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner init(AdminRepository adminRepository,
                           PasswordEncoder passwordEncoder) {

        return args -> {

            if (adminRepository.findByUsername("admin").isEmpty()) {

                Admin admin = new Admin();

                admin.setUsername("admin");
                admin.setPassword(passwordEncoder.encode("admin123"));

                adminRepository.save(admin);

                System.out.println("==================================");
                System.out.println("Default Admin Created");
                System.out.println("Username : admin");
                System.out.println("Password : admin123");
                System.out.println("==================================");
            }
        };
    }
}