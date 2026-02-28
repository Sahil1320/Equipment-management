-- Database schema for equipment management system

CREATE TABLE equipment_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE equipment (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    type_id INTEGER NOT NULL REFERENCES equipment_types(id) ON DELETE RESTRICT,
    status VARCHAR(50) NOT NULL CHECK (status IN ('Active','Inactive','Under Maintenance')),
    last_cleaned_date DATE
);

CREATE TABLE maintenance_logs (
    id SERIAL PRIMARY KEY,
    equipment_id INTEGER NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
    maintenance_date DATE NOT NULL,
    notes TEXT,
    performed_by VARCHAR(200)
);
