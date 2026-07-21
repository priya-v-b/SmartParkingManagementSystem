package com.example.park.config;

import java.io.File;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {

        String path = new File("qrcodes").getAbsolutePath();

        registry.addResourceHandler("/qrcodes/**")
                .addResourceLocations("file:" + path + "/");
    }
}