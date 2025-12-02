package com.hotelms.repository;

import com.hotelms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email); // select email from users where email = ?
    boolean existsByEmail(String email);
}

