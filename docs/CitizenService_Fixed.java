package com.cts.transport_gov.authentication_service.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cts.transport_gov.authentication_service.dto.CitizenCreateRequest;
import com.cts.transport_gov.authentication_service.dto.CitizenResponse;
import com.cts.transport_gov.authentication_service.dto.CitizenUpdateRequest;
import com.cts.transport_gov.authentication_service.enums.UserRole;
import com.cts.transport_gov.authentication_service.exceptions.AuthenticationException;
import com.cts.transport_gov.authentication_service.exceptions.UserAlreadyExistsExcetions;
import com.cts.transport_gov.authentication_service.model.Citizen;
import com.cts.transport_gov.authentication_service.respository.CitizenRepository;
import com.cts.transport_gov.authentication_service.respository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * Service implementation for managing Citizen lifecycle and profile operations.
 * Handles registration, profile updates, and secure password management.
 * 
 * ✅ FIXED: Role is automatically set to CITIZEN_PASSENGER - no role dropdown needed on frontend
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class CitizenService implements ICitizenService {

	private final CitizenRepository citizenRepository;
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final ModelMapper mapper;

	/**
	 * Registers a new citizen after verifying the phone number uniqueness.
	 * ✅ IMPORTANT: Role is automatically set to CITIZEN_PASSENGER
	 * 
	 * @param request Data containing the citizen's registration information
	 * @return CitizenResponse containing the newly created record details
	 * @throws UserAlreadyExistsExcetions if the phone number is already in use by a citizen
	 */
	@Override
	public CitizenResponse addCitizen(CitizenCreateRequest request) {
		log.info("Registering new citizen with phone: {}", request.getPhone());

		// Ensure no duplicate account exists for this phone number
		citizenRepository.findByPhone(request.getPhone()).ifPresent(c -> {
			throw new UserAlreadyExistsExcetions("Account with phone " + request.getPhone() + " already exists.");
		});

		// Check for duplicate email
		if (request.getEmail() != null && !request.getEmail().isEmpty()) {
			citizenRepository.findByEmail(request.getEmail()).ifPresent(c -> {
				throw new UserAlreadyExistsExcetions("Account with email " + request.getEmail() + " already exists.");
			});
		}

		// Map DTO to Entity and persist
		Citizen citizen = mapper.map(request, Citizen.class);
		Citizen savedCitizen = citizenRepository.save(citizen);

		return mapper.map(savedCitizen, CitizenResponse.class);
	}

	/**
	 * Updates an existing citizen's profile details.
	 * 
	 * @param id      The primary key of the citizen
	 * @param request The updated data
	 * @return Updated CitizenResponse
	 * @throws java.util.NoSuchElementException if ID is not found
	 */
	@Override
	public CitizenResponse updateCitizen(Long id, CitizenUpdateRequest request) {
		log.info("Updating citizen ID: {}", id);

		// Retrieve existing record or throw exception
		Citizen existingCitizen = citizenRepository.findById(id).orElseThrow();

		// Merge updated fields into the existing entity
		mapper.map(request, existingCitizen);

		Citizen updatedCitizen = citizenRepository.save(existingCitizen);
		return mapper.map(updatedCitizen, CitizenResponse.class);
	}

	/**
	 * Retrieves a single citizen's profile by ID.
	 * 
	 * @param id The citizen ID
	 * @return CitizenResponse
	 */
	@Override
	public CitizenResponse getCitizenById(Long id) {

	    // ✅ Get logged-in user
	    Authentication auth = SecurityContextHolder.getContext().getAuthentication();

	    String loggedInUserPhone = auth.getName(); // assuming phone used as username

	    // ✅ Fetch logged-in citizen
	    Citizen loggedInCitizen = citizenRepository
	            .findByPhone(loggedInUserPhone)
	            .orElseThrow(() -> new RuntimeException("Logged in user not found"));

	    // ✅ ROLE CHECK
	    if (!loggedInCitizen.getRole().name().equals("ADMINISTRATOR")) {

	        // ✅ If not admin → allow only self access
	        if (!loggedInCitizen.getCitizenId().equals(id)) {
	            throw new RuntimeException("Access Denied: You can only view your own profile");
	        }
	    }

	    // ✅ Fetch requested citizen
	    Citizen citizen = citizenRepository.findById(id)
	            .orElseThrow(() -> new RuntimeException("Citizen not found"));

	    return mapper.map(citizen, CitizenResponse.class);
	}

	/**
	 * Fetches all registered citizens from the system.
	 * 
	 * @return List of CitizenResponse DTOs
	 */
	@Override
	public List<CitizenResponse> getAll() {
		return citizenRepository.findAll().stream()
				.map(citizen -> mapper.map(citizen, CitizenResponse.class))
				.collect(Collectors.toList());
	}

	/**
	 * Securely saves a citizen with an encrypted password and default role.
	 * ✅ IMPORTANT: Role is automatically set to CITIZEN_PASSENGER - no role parameter needed
	 * 
	 * @param requestDto DTO containing citizen details including password
	 * @return CitizenResponse
	 * @throws AuthenticationException if the phone number exists in any user table
	 */
	@Override
	public CitizenResponse save(CitizenCreateRequest requestDto) {
		log.info("Saving new citizen with email: {}", requestDto.getEmail());
		
		// Global check across repositories to prevent duplicate phone numbers
		Optional<Citizen> exitsCitizen = citizenRepository.findByPhone(requestDto.getPhone());
		if (exitsCitizen.isPresent()) {
			throw new AuthenticationException("Citizen with phone " + requestDto.getPhone() + " already exists");
		}

		Optional<com.cts.transport_gov.authentication_service.model.User> exitsUser = 
			userRepository.findByPhone(requestDto.getPhone());
		if (exitsUser.isPresent()) {
			throw new AuthenticationException("User with phone " + requestDto.getPhone() + " already exists");
		}

		// Check email uniqueness
		if (requestDto.getEmail() != null && !requestDto.getEmail().isEmpty()) {
			Optional<Citizen> exitsEmail = citizenRepository.findByEmail(requestDto.getEmail());
			if (exitsEmail.isPresent()) {
				throw new AuthenticationException("Citizen with email " + requestDto.getEmail() + " already exists");
			}
		}

		Citizen citizen = mapper.map(requestDto, Citizen.class);
		citizen.setPhone(requestDto.getPhone());
		citizen.setEmail(requestDto.getEmail());

		// ✅ Encrypt the plain-text password before saving
		citizen.setPassword(passwordEncoder.encode(requestDto.getPassword()));

		// ✅ IMPORTANT: Assign the default role for registered citizens
		// NO role field from request - always CITIZEN_PASSENGER
		citizen.setRole(UserRole.CITIZEN_PASSENGER);

		log.info("Citizen role set to CITIZEN_PASSENGER for email: {}", requestDto.getEmail());

		Citizen savedCitizen = citizenRepository.save(citizen);

		return mapper.map(savedCitizen, CitizenResponse.class);
	}

	@Override
	public void forgotPasswordC(String phone, String newPassword) {

		String encodedPassword = passwordEncoder.encode(newPassword);

		// Update Citizen password
		citizenRepository.findByPhone(phone).ifPresent(citizen -> {
			citizen.setPassword(encodedPassword);
			citizenRepository.save(citizen);
		});

		// Update User password (VERY IMPORTANT)
		userRepository.findByPhone(phone).ifPresent(user -> {
			user.setPassword(encodedPassword);
			userRepository.save(user);
		});
	}

	@Override
	public CitizenResponse getCitizenByEmail(String email) {
		Citizen citizen = citizenRepository.findByEmail(email)
				.orElseThrow(() -> new RuntimeException("Citizen not found with email: " + email));
		return mapper.map(citizen, CitizenResponse.class);
	}
}
