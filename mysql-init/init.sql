CREATE DATABASE IF NOT EXISTS laravel_db;
USE laravel_db;

CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL
);

INSERT INTO user (name, password) VALUES 
('Nguyen Van A', '123456'),
('Tran Thi Thuy Ngoc', 'admin123');
