package com.cts.transport_gov.authentication_service.dto;

import java.time.LocalDate;
import com.cts.transport_gov.authentication_service.enums.CitizenStatus;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * DTO for Citizen Registration/Signup
 * Role is NOT included - it's automatically set to CITIZEN_PASSENGER
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CitizenCreateRequest {
    private String name;
    private LocalDate dob;
    private String gender;
    private String address;
    private String phone;
    private String password;
    private String email;
    private CitizenStatus status;
    // NOTE: Role is NOT included here - it's set by service to CITIZEN_PASSENGER
}
