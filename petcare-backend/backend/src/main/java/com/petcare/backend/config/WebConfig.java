package com.petcare.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import java.io.File;
import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Absolute Path తీసుకోవడం
        String uploadPath = Paths.get("uploads").toAbsolutePath().toString();
        
        // Windows లో స్లాష్‌లు సరిగ్గా ఉండటానికి (file:///C:/path/to/uploads/)
        String resourceLocation = "file:///" + uploadPath + File.separator;

        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(resourceLocation);
        
        // డీబగ్గింగ్ కోసం: మీ కన్సోల్ లో ఈ పాత్ ప్రింట్ అవుతుంది, దాన్ని కాపీ చేసి చెక్ చేయండి
        System.out.println("--- Static Resource Mapping ---");
        System.out.println("Local Folder Path: " + uploadPath);
        System.out.println("Resource Location: " + resourceLocation);
    }
}