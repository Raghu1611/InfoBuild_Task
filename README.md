# Task Manager App - ValetDesk Internship Assignment

A robust, full-stack mobile application built using **React Native (Expo)** and **Flask**. This project was developed as part of the technical screening for the functionality of fetching, viewing, and creating tasks.

## � Features

- **Task Feed**: Displays a scrollable list of tasks with status indicators.
- **Task Details**: Comprehensive view of a selected task showing title, description, status, and creation date.
- **Create Task**: Interactive form to retrieve user input and submit new tasks to the backend.
- **Pull-to-Refresh**: Update the task list effectively.
- **Loading & Error States**: Graceful handling of network delays and API errors.
- **Platform Adaptability**: Automatically configures API URLs for Android Emulator (`10.0.2.2`) vs iOS/Web (`localhost`).

## 🛠 Tech Stack

### Frontend (Mobile App)
- **Framework**: React Native (via Expo SDK)
- **Navigation**: React Navigation (Native Stack)
- **Networking**: Axios
- **UI Components**: Custom reusable components (`ItemCard`, `Loader`, `ErrorMessage`)
- **Styling**: StyleSheet API

### Backend (API)
- **Framework**: Flask (Python)
- **Data Store**: In-memory Python list (Mock database)
- **Utilities**: `flask-cors` for cross-origin resource sharing

## 🚀 Getting Started

Follow these instructions to run the project locally.

### 1. Backend Setup

The backend runs on Flask and serves the REST API.

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```
*The server will start at `http://0.0.0.0:5000`*

### 2. Frontend Setup

The mobile application is built with Expo.

```bash
# Navigate to the mobile app directory
cd mobile-app

# Install dependencies
npm install

# Start the development server
npx expo start
```
*Press `a` to run on Android Emulator, `i` for iOS Simulator, or use the Expo Go app to scan the QR code.*

## 📂 Project Structure

```
InfoBuild_Task/
├── backend/
│   ├── app.py              # Main Flask application file containing API routes
│   └── requirements.txt    # Python dependencies
│
└── mobile-app/
    ├── src/
    │   ├── components/     # Reusable UI components (ItemCard, Loader, etc.)
    │   ├── navigation/     # Navigation setup (AppNavigator.js)
    │   ├── screens/        # Screen components (ListScreen, DetailScreen, CreateScreen)
    │   └── services/       # API configuration and service functions (api.js)
    ├── App.js              # Application entry point
    └── package.json        # Frontend dependencies
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/items` | Fetch all tasks |
| `GET` | `/items/<id>` | Fetch details of a specific task |
| `POST` | `/items` | Create a new task (Requires `title` and `description`) |

## 🧠 Design Decisions

1.  **Architecture**: Adopted a clean separation of concerns by isolating API logic, screens, and reusable components. This functionality facilitates easier testing and maintenance.
2.  **Navigation**: Used `native-stack` for performance and a native feel on iOS and Android.
3.  **Error Handling**: Implemented centralized error handling in the UI to inform users of network issues rather than failing silently.
4.  **Backend Simplicity**: Used an in-memory data structure for the backend to satisfy the assignment requirements efficiently without the overhead of a local database setup.

## 🔮 Future Improvements

Given more time, I would implement:
1.  **Persistent Database**: Integrate SQLite or PostgreSQL to persist data across server restarts.
2.  **State Management**: Utilize Redux Toolkit or React Context to manage global state and avoid redundant data fetching.
3.  **Authentication**: Add user login/signup functionality.
4.  **TypeScript**: Migrate the codebase to TypeScript for strong typing and better developer experience.


