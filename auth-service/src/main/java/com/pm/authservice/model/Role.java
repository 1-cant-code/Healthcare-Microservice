package com.pm.authservice.model;

public enum Role {
    USER,
	APPOINTMENT_MANAGER,
    ADMIN;

	public String authority() {
		return "ROLE_" + name();
	}
}
