

INSERT INTO categories(name)
VALUES
('boots'),
('clothing'),
('goalkeeper gloves'),
('ball'),
('accessories');

INSERT INTO order_statuses(name)
VALUES
('NOT CONFIRMED'),
('CONFIRMED'),
('COMPLETED'),
('CANCELED');

INSERT INTO roles(name)
VALUES
('USER'),
('STAFF');

---haslo: 12345678
INSERT INTO users(user_id, role_id, username, password_hash,email, phone_number)
VALUES
(118937812
, 2, 'staffuser', '$2a$10$OoluQbJkbIs0acpovkBSduIjevit5jc5vZOBLEWP3fi2px7nyO4pm',
 'staff@example.com', '123456789');
