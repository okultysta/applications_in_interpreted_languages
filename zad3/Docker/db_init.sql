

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

INSERT INTO products (name, description, unit_price, unit_weight, category_id)
VALUES
('Nike Mercurial Vapor 15',
 'Profesjonalne korki piłkarskie do gry na naturalnej murawie.',
 799, 0.45, 1),

('Adidas Predator Edge',
 'Buty piłkarskie zapewniające doskonałą kontrolę piłki.',
 749, 0.48, 1),

('Puma Future Z',
 'Lekkie korki piłkarskie dla dynamicznych zawodników.',
 699, 0.44, 1);

INSERT INTO products (name, description, unit_price, unit_weight, category_id)
VALUES
('Koszulka treningowa Adidas',
 'Oddychająca koszulka treningowa z materiału AEROREADY.',
 129, 0.20, 2),

('Spodenki Nike Dri-FIT',
 'Lekkie spodenki sportowe odprowadzające wilgoć.',
 119, 0.22, 2),

('Bluza Puma Training',
 'Bluza sportowa idealna na chłodniejsze dni.',
 249, 0.55, 2);


INSERT INTO products (name, description, unit_price, unit_weight, category_id)
VALUES
('Rękawice bramkarskie Reusch Attrakt',
 'Profesjonalne rękawice dla bramkarzy.',
 299, 0.35, 3),

('Nike Goalkeeper Match',
 'Rękawice bramkarskie do treningów i meczów.',
 199, 0.32, 3);


INSERT INTO products (name, description, unit_price, unit_weight, category_id)
VALUES
('Adidas Champions League Ball',
 'Oficjalna piłka meczowa Ligi Mistrzów.',
 179, 0.43, 4),

('Nike Academy Team Ball',
 'Piłka treningowa o wysokiej trwałości.',
 129, 0.45, 4);


INSERT INTO products (name, description, unit_price, unit_weight, category_id)
VALUES
('Torba sportowa Adidas',
 'Pojemna torba sportowa na trening i mecze.',
 199, 0.90, 5),

('Ochraniacze Nike Mercurial',
 'Lekkie ochraniacze piłkarskie z anatomicznym kształtem.',
 89, 0.18, 5);
 