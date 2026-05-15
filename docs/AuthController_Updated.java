package com.cts.transport_gov.authentication_service.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cts.transport_gov.authentication_service.dto.CitizenCreateRequest;
import com.cts.transport_gov.authentication_service.dto.CitizenResponse;
import com.cts.transport_gov.authentication_service.dto.LoginRequestDto;
import com.cts.transport_gov.authentication_service.dto.LoginResponseDto;
import com.cts.transport_gov.authentication_service.dto.ResetPasswordRequestDto;
import com.cts.transport_gov.authentication_service.dto.UserCreateRequest;
import com.cts.transport_gov.authentication_service.dto.UserResponse;
import com.cts.transport_gov.authentication_service.security.AuthService;
import com.cts.transport_gov.authentication_service.service.ICitizenService;
import com.cts.transport_gov.authentication_service.service.IUserService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * REST Controller for Authentication Operations
 * Handles user signup, citizen signup, login, and password reset
 * 
 * CORS is enabled globally via CorsConfig.java
 */
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(
    origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://127.0.0.1:5173", "http://127.0.0.1:5174", "http://127.0.0.1:5175"},
    allowedHeaders = "*",
    methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS},
    allowCredentials = "true",
    maxAge = 3600
)
public class AuthController {
	private final AuthService authService;
	private final IUserService userService;
	private final ICitizenService citizenService;

	/**
	 * User Signup Endpoint
	 * Creates a new user account with ADMIN/STAFF role
	 * 
	 * @param requestDto User registration data (name, email, phone, password, role, status)
	 * @return UserResponse with created user details
	 * 
	 * Request Body Example:
	 * {
	 *   "name": "John Doe",
	 *   "email": "john@example.com",
	 *   "phone": "1234567890",
	 *   "password": "SecurePass123!",
	 *   "role": "ADMIN",
	 *   "status": "ACTIVE"
	 * }
	 */
	@PostMapping("/user/signup")
	public ResponseEntity<UserResponse> userSignup(@RequestBody UserCreateRequest requestDto) {
		log.info("User signup attempt for email: {}", requestDto.getEmail());
		try {
			UserResponse response = userService.save(requestDto);
			log.info("User signup successful for email: {}", requestDto.getEmail());
			return ResponseEntity.status(HttpStatus.CREATED).body(response);
		} catch (Exception e) {
			log.error("User signup failed for email: {}", requestDto.getEmail(), e);
			throw e;
		}
	}

	/**
	 * Citizen Signup Endpoint
	 * Creates a new citizen account with CITIZEN_PASSENGER role
	 * 
	 * @param dto Citizen registration data (name, email, phone, password, dob, gender, address, status)
	 * @return CitizenResponse with created citizen details
	 * 
	 * Request Body Example:
	 * {
	 *   "name": "xyz",
	 *   "email": "xyz@gmail.com",
	 *   "phone": "4040404040",
	 *   "password": "123213Abhi@",
	 *   "dob": "2000-01-15",
	 *   "gender": "MALE",
	 *   "address": "123 Main St, City",
	 *   "status": "ACTIVE"
	 * }
	 */
	@PostMapping("/citizen/signup")
	public ResponseEntity<CitizenResponse> citizenSignup(@RequestBody CitizenCreateRequest dto) {
		log.info("Citizen signup attempt for email: {}", dto.getEmail());
		try {
			CitizenResponse response = citizenService.save(dto);
			log.info("Citizen signup successful for email: {}", dto.getEmail());
			return ResponseEntity.status(HttpStatus.CREATED).body(response);
		} catch (Exception e) {
			log.error("Citizen signup failed for email: {}", dto.getEmail(), e);
			throw e;
		}
	}

	/**
	 * Login Endpoint
	 * Authenticates user/citizen and returns JWT token
	 * 
	 * @param loginRequestDto Login credentials (email/phone and password)
	 * @return LoginResponseDto with JWT token, user details, and role
	 * 
	 * Request Body Example:
	 * {
	 *   "email": "xyz@gmail.com",
	 *   "password": "123213Abhi@"
	 * }
	 */
	@PostMapping("/login")
	public ResponseEntity<LoginResponseDto> login(@RequestBody LoginRequestDto loginRequestDto) {
		log.info("Login attempt for user: {}", loginRequestDto.getEmail());
		try {
			LoginResponseDto response = authService.login(loginRequestDto);
			log.info("Login successful for user: {}", loginRequestDto.getEmail());
			return ResponseEntity.ok(response);
		} catch (Exception e) {
			log.error("Login failed for user: {}", loginRequestDto.getEmail(), e);
			throw e;
		}
	}

	/**
	 * Password Reset Endpoint (Forgot Password)
	 * Resets password using email and new password
	 * Note: In production, implement OTP/token verification
	 * 
	 * @param req Reset password request with email and new password
	 * @return Success message with reset status
	 * 
	 * Request Body Example:
	 * {
	 *   "email": "xyz@gmail.com",
	 *   "newPassword": "NewSecurePass123!"
	 * }
	 */
	@PostMapping("/reset-password")
	public ResponseEntity<String> resetPassword(@RequestBody ResetPasswordRequestDto req) {
		log.info("Password reset attempt for email: {}", req.getEmail());
		try {
			String result = authService.forgotPassword(req.getEmail(), req.getNewPassword());
			log.info("Password reset successful for email: {}", req.getEmail());
			return ResponseEntity.ok(result);
		} catch (Exception e) {
			log.error("Password reset failed for email: {}", req.getEmail(), e);
			throw e;
		}
	}

	/**
	 * Health Check Endpoint
	 * Verifies the authentication service is running
	 */
	@GetMapping("/health")
	public ResponseEntity<String> health() {
		return ResponseEntity.ok("Authentication Service is running");
	}
}
