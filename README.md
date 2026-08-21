# PM Accelerator Full-Stack Weather App

## Description
This project is a full-stack weather application developed for the PM Accelerator AI Engineer Intern Technical Assessment. The application takes user-input, gathers data from outside sources via API retrieval, and provides users with relevant real-time weather information. 

## Description
This project is a full-stack weather application developed for the PM Accelerator AI Engineer Intern Technical Assessment. The application takes user-input, gathers data from outside sources via API retrieval, and provides users with relevant real-time weather information. 

* **PM Accelerator:** Founded by Dr. Nancy Li, Product Manager Accelerator is a leading educational platform and tech career coaching space. It serves aspiring and established product managers looking to accelerate their careers through proven job offer accelerators and cutting-edge AI PM Bootcamps.
* **Developer:** AYOUB BEN DAOUD.

## Features

### Frontend (Tech Assessment #1)
* **Flexible Location Search:** Users can enter a location using various formats, including Zip Code/Postal Code, GPS Coordinates, Landmarks, Town, or City, to retrieve the current weather.
* **Geolocation Support:** Users can view the weather based on their current location.
* **Visual Weather Display:** The app shows the weather clearly with useful details, utilizing icons and images to make the information visually appealing.
* **Responsive Design:** Built with a web-first approach that adapts seamlessly to various screen sizes and devices, including desktops, tablets, and smartphones.
* **Stand Apart Features:** Includes a clear and organized 5-day forecast layout and graceful error handling for instances like a city not being found or an API request failing.
* **Tech Stack:** Built utilizing a JavaScript framework, specifically avoiding Python or Java frontend frameworks.

### Backend & Database (Tech Assessment #2)
* **Database Persistence:** Utilizes a database (SQL or NoSQL) to persist data and support full CRUD functionality.
* **Create & Validate:** Allows users to enter a location and date range, outputs the temperature for that range, and stores the information in the database. The system validates both the date ranges and the existence of the location.
* **Read, Update, Delete:** Users can retrieve previously stored records, update them, and delete any records from the database.
* **Data Export:** Includes functionality for users to export data from the database into formats such as JSON or CSV (delimited).
* **Stand Apart Features (API Integration):** Incorporates an additional third-party API to provide YouTube videos related to the location the user chose.

## Requirements & Installation
To see which libraries and packages need to be installed, please refer to the requirement files (e.g., `package.json` for frontend and backend) included in the repository.

### How to Run the Project
1. Clone or download this repository to your local machine.
2. Ensure Docker Desktop is running.
3. Open your terminal in the root directory of the project.
4. Run `docker compose up --build` to containerize and launch the application.
5. Access the frontend UI at `http://localhost:5173` and the backend API at `http://localhost:8000/health`.
6. create .env in backend file with YOUTUBE_API_KEY = .

## Demo Video :
https://drive.google.com/file/d/1sQcsgpmLjbHeUrcoi-cCjWuh3555WDRW
