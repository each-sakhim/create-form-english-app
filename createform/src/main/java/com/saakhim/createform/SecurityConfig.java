package com.saakhim.createform;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Value("${app.admin.username:admin}")
    private String adminUsername;

    @Value("${app.admin.password:admin123}")
    private String adminPassword;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public UserDetailsService userDetailsService(PasswordEncoder passwordEncoder) {
        UserDetails admin = User.builder()
                .username(adminUsername)
                .password(passwordEncoder.encode(adminPassword))
                .roles("ADMIN")
                .build();

        return new InMemoryUserDetailsManager(admin);
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // បើប្រើ fetch() ពី frontend ដោយមិនបានផ្ញើ CSRF token សម្រាប់ API នេះ អាច
                // disable csrf ឬកំណត់ឱ្យសមស្រប
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        // ១. សម្រាប់អ្នកធ្វើ quiz (មិនបាច់ login)
                        .requestMatchers("/", "/index.html", "/css/**", "/js/**").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/quiz/submissions").permitAll()

                        // ២. ទាមទារ login តែពេលចូល admin ប៉ុណ្ណោះ
                        .requestMatchers("/admin.html", "/api/quiz/submissions", "/api/quiz/submissions/**")
                        .hasRole("ADMIN")

                        .anyRequest().permitAll())
                .httpBasic(Customizer.withDefaults()); // ឬ .formLogin(...) បើអ្នកប្រើ form login

        return http.build();
    }
}