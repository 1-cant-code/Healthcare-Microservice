package com.pm.apigateway.controller

import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import reactor.core.publisher.Mono

@RestController
class AdminTestController {

    @GetMapping("/api/admin-test")
    @PreAuthorize("hasRole('ADMIN')")
    fun adminTest(): Mono<ResponseEntity<String>> {
        return Mono.just(
            ResponseEntity.ok("Admin access granted!")
        )
    }
}
