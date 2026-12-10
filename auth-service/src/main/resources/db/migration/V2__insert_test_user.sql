INSERT INTO users (id, email, password, role)
VALUES (
    '223e4567-e89b-12d3-a456-426614174006',
    'testuser@test.com',
    '$2a$10$FX1/0aJt3NW1lDWhnkxvKOIcESwhGSucr85ZarwveLlliqjJXDMaC',
    'ADMIN'
)
ON CONFLICT DO NOTHING;
