\# Galeria – Spring Boot + React Frontend



This is a full-stack project with a \*\*Spring Boot backend\*\* (Java) and a \*\*React frontend\*\* (TypeScript). The backend serves APIs and stores data (e.g., gallery items). The frontend lives in the `frontend/` folder.



Technologies used: Backend (Java): Spring Boot 3, Spring Web (REST APIs), Spring Data JPA, H2 in-memory database. Frontend (React): React + TypeScript, React Paper, FontAwesome Icons, LocalStorage (if needed).



How to run:



\*\*Backend:\*\* Open a terminal in the project root and run `./mvnw spring-boot:run` (Linux/Mac) or `mvnw.cmd spring-boot:run` (Windows). The backend will run at http://localhost:8080. The H2 console is available at http://localhost:8080/h2-console (JDBC URL: jdbc:h2:mem:testdb, user: sa, no password).



\*\*Frontend:\*\* Navigate to the `frontend/` folder. If it is not yet initialized as a React app, run `npx create-react-app . --template typescript`. Then install required libraries, for example: `npm install react react-dom react-scripts @mui/material @emotion/react @emotion/styled @fortawesome/fontawesome-free`. Finally, start the frontend with `npm install` and `npm start`. The app will open at http://localhost:3000 and communicate with the backend at http://localhost:8080.



Project structure (matches the GitHub repository):



demo/  

├─ .mvn/  

├─ frontend/  

├─ src/  # Spring Boot source code  

├─ mvnw  

├─ mvnw.cmd  

├─ pom.xml  

├─ .gitignore  

└─ .gitattributes  



Notes: Make sure the frontend points to the correct backend API URL (http://localhost:8080). The backend uses an in-memory H2 database, so all data will be lost after restarting. For production, consider building the React frontend (`npm run build`) and serving it from Spring Boot (`src/main/resources/static/`). You can also add environment variables to configure API URLs and modes (development, production).



License: Open-source, free to use.

