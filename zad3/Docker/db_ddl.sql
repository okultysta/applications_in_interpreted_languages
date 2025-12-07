
DROP TABLE IF EXISTS ordered_products CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS order_statuses CASCADE;
DROP TABLE IF EXISTS roles CASCADE;

CREATE TABLE categories(
    category_id SERIAL NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE products(
    product_id SERIAL NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description VARCHAR NOT NULL,
    unit_price INT NOT NULL,
    unit_weight DECIMAL(10,2) NOT NULL,
    category_id INT NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

CREATE TABLE roles(
    role_id SERIAL NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE users(
    user_id SERIAL NOT NULL PRIMARY KEY,
    role_id INT NOT NULL,
    username VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(60) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(9) NOT NULL,
    FOREIGN KEY (role_id) REFERENCES roles(role_id)
);

CREATE TABLE order_statuses(
    status_id SERIAL NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE orders(
    order_id SERIAL NOT NULL PRIMARY KEY,
    status_id INT NOT NULL,
    user_id INT NOT NULL,
    acceptance_date DATE,
    FOREIGN KEY(status_id) REFERENCES order_statuses(status_id),
    FOREIGN KEY(user_id) REFERENCES users(user_id)
);



CREATE TABLE ordered_products(
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price INT not null,
    PRIMARY KEY(order_id, product_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id),
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);

CREATE TABLE opinions(
    opinion_id SERIAL NOT NULL PRIMARY KEY,
    order_id INT NOT NULL,
    rating INT NOT NULL,
    description VARCHAR NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
);


