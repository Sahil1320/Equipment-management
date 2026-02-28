# Equipment Management System

This repository contains a full-stack application for managing equipment, including types, status, and maintenance logs.

## Setup Instructions

1. **PostgreSQL Database**
   - Install and start PostgreSQL (e.g. `sudo service postgresql start` on Linux or using
     the installer on Windows/Mac).
   - Create a database and a dedicated user. Example using `psql` shell:
     ```sql
     CREATE DATABASE equipment_db;
     CREATE USER equip_user WITH ENCRYPTED PASSWORD 'secret';
     GRANT ALL PRIVILEGES ON DATABASE equipment_db TO equip_user;
     ```
   - Run the DDL in `db/schema.sql` against the new database:
     ```bash
     psql -U equip_user -d equipment_db -f db/schema.sql
     ```
   - Configure the Spring Boot datasource in [application.properties](http://_vscodecontentref_/1):
     ```properties
     spring.datasource.url=jdbc:postgresql://localhost:5432/equipment_db
     spring.datasource.username=equip_user
     spring.datasource.password=secret
     spring.jpa.hibernate.ddl-auto=update
     ```
   - (Optional) add some sample rows for testing:
     ```sql
     INSERT INTO equipment_types (name) VALUES ('Laptop'), ('Projector');
     INSERT INTO equipment (name, type_id, status, last_cleaned_date) VALUES
       ('HP EliteBook', 1, 'Inactive', NULL);
     ```
   - Start the backend; it will log a successful connection. If it cannot connect you will
     see startup errors such as "Connection refused" or "password authentication failed." Make
     sure PostgreSQL is listening on the configured port and the credentials match.

2. **Backend**
   - Navigate to the `backend` folder. A `pom.xml` is provided for Maven.
   - You need a Java 17+ JDK installed. Either install **Maven 3.8+** or generate a Maven
     wrapper yourself (e.g. `mvn -N io.takari:maven:wrapper`).
   - Once Maven is available, run:
     ```bash
     mvn clean package    # compile & download dependencies
     mvn spring-boot:run  # start the application
     ```
     (or `./mvnw ...` if you add a wrapper)
   - Alternatively run `EquipmentApplication` from your IDE.
   - If you encounter compilation errors in your editor (missing Jakarta or Lombok), make sure
     you trigger a Maven build so the IDE can download dependencies.
   - Dependencies used: Spring Web, Spring Data JPA, PostgreSQL Driver, Lombok, Validation.

3. **Frontend**
   - The project was scaffolded using `npx create-vite@latest` with the React template.
   - Additional packages used: `axios` for HTTP, `tailwindcss` for styling, and a small set of
     custom UI components in `src/components/ui` that mimic `shadcn/ui` (Input, Button, Select, Modal).
   - After pulling the repo, go to the `frontend` folder and run:
     ```bash
     npm install
     # if tailwind is not already installed, also run:
     npm install -D tailwindcss postcss autoprefixer
     ```
   - The repository contains pre‑configured `tailwind.config.cjs` and `postcss.config.cjs`.
   - Start the dev server:
     ```bash
     npm run dev
     ```
   - The frontend will launch on http://localhost:5173 by default (or another port if 5173 is occupied).

  The Vite configuration includes a proxy so that requests to [/api/*](http://_vscodecontentref_/2) are forwarded to
  `http://localhost:8080` (the backend). This means you must have the backend running
  on port 8080 when developing, otherwise API calls will return the frontend HTML
  (which is what caused the "Unexpected equipment response" warning earlier).

  Make sure you are running Node 20.19+ or a newer LTS release; Vite currently
  complains if the Node version is too old.

  Once the dev server starts you can open a browser to that URL to view and interact with the application.

## Libraries
- Spring Boot (Web, Data JPA, Validation)
- PostgreSQL JDBC Driver
- Lombok
- React, Vite, Tailwind, shadcn UI, axios

## Assumptions
- Equipment types are dynamic and stored in the database; not hardcoded.
- API is served from [/api](http://_vscodecontentref_/3) and frontend is configured to proxy to backend in development.
- The 30-day cleaning rule is enforced server-side and returns 400 Bad Request if violated.

For further details see [COMPLIANCE.md](http://_vscodecontentref_/4).
