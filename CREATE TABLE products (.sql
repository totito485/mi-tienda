/mi-tienda
│
├── package.json
├── server.js
├── /views
│   └── index.ejs
├── /public
│   ├── style.css
│   └── (imágenes opcionales)
└── /sql
    └── products.sql
-- Crea la base de datos
CREATE DATABASE IF NOT EXISTS mi_tienda;
USE mi_tienda;

-- Crea la tabla de productos
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    price DECIMAL(10,2),
    in_stock BOOLEAN
);

-- Inserta productos de ejemplo
INSERT INTO products (name, price, in_stock) VALUES
('Blusa Elegante', 27999.00, TRUE),
('Jeans Slim Fit', 34999.00, TRUE),
('Camisa Casual', 29999.00, TRUE),
('Vestido de Verano', 35999.00, TRUE);