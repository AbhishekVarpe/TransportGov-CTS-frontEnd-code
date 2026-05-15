# CORS Configuration Guide for Spring Boot Backend

## Problem
You're getting a CORS error when trying to signup from the frontend:
```
Access to XMLHttpRequest at 'http://localhost:8081/auth/user/signup' from origin 'http://localhost:5174' 
has been blocked by CORS policy: Response to preflight request doesn't pass access control check: 
No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

## Solution
Add CORS configuration to your Spring Boot application.

### Option 1: Global CORS Configuration (Recommended)

Create a new file: `src/main/java/com/cts/transport_gov/authentication_service/config/CorsConfig.java`

```java
package com.cts.transport_gov.authentication_service.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:5173", "http://localhost:5174", "http://127.0.0.1:5173", "http://127.0.0.1:5174")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
                        .allowedHeaders("*")
                        .allowCredentials(true)
                        .maxAge(3600);
            }
        };
    }
}
```

### Option 2: Application Properties Configuration

Add to `src/main/resources/application.properties`:

```properties
# CORS Configuration
spring.web.cors.allowed-origins=http://localhost:5173,http://localhost:5174,http://127.0.0.1:5173,http://127.0.0.1:5174
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS,PATCH
spring.web.cors.allowed-headers=*
spring.web.cors.allow-credentials=true
spring.web.cors.max-age=3600
```

### Option 3: Using @CrossOrigin Annotation (Per Endpoint)

Add to your controller:

```java
@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"}, 
             allowedHeaders = "*", 
             methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS})
public class AuthenticationController {
    
    @PostMapping("/user/signup")
    public ResponseEntity<?> signup(@RequestBody CitizenCreateRequest request) {
        // your code
    }
}
```

## Configuration Breakdown

| Property | Value | Meaning |
|----------|-------|---------|
| `allowedOrigins` | `http://localhost:5173, http://localhost:5174` | Allow requests from these frontend URLs |
| `allowedMethods` | `GET, POST, PUT, DELETE, OPTIONS, PATCH` | Allow these HTTP methods |
| `allowedHeaders` | `*` | Allow all headers (including Authorization) |
| `allowCredentials` | `true` | Allow sending cookies/credentials |
| `maxAge` | `3600` | Cache preflight requests for 1 hour |

## Testing

After implementing CORS:

1. **Backend**: Start your Spring Boot server on `http://localhost:8081`
2. **Frontend**: Start your Vite server on `http://localhost:5173` or `http://localhost:5174`
3. **Test**: Try signing up in the frontend

### Expected Behavior:
- ✅ Preflight request (OPTIONS) succeeds
- ✅ POST request succeeds
- ✅ No CORS errors in console

## Troubleshooting

### Issue: Still getting CORS error?
1. Make sure backend has restarted after adding CORS config
2. Verify the frontend URL matches `allowedOrigins` exactly
3. Check browser console for exact error message
4. Try clearing browser cache

### Issue: 401 Unauthorized after signup?
This is expected if your signup endpoint returns a token. The axios interceptor will handle it.

## Important Notes

⚠️ **Security Considerations:**
- `allowedOrigins: "*"` allows ANY origin - only use in development
- For production, specify exact origins: `allowedOrigins="https://yourdomain.com"`
- Don't allow `allowedHeaders: "*"` with sensitive endpoints in production
- Set proper `maxAge` based on your security requirements

## Frontend Port Mismatch

Your frontend is running on `http://localhost:5174` but vite default is `5173`. Make sure to include both:

```java
allowedOrigins("http://localhost:5173", "http://localhost:5174", 
               "http://127.0.0.1:5173", "http://127.0.0.1:5174")
```

Or check which port your Vite server is using by looking at the terminal output.
