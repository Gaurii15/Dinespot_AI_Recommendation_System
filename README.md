# 🍽️ DineSpot – AI Restaurant Recommendation System

**DineSpot** is a full-stack restaurant recommendation web application that helps users discover restaurants based on their **cuisine preference, budget, and location**.

The project uses a cleaned Zomato restaurant dataset and a Python-based recommendation engine to rank restaurants according to their ratings, popularity, and user-selected preferences.

## 🌐 Live Demo

**Frontend:**
https://dinespot-ai-recommendation-system.vercel.app

**Backend API:**
https://dinespot-backend-f80s.onrender.com/

> The frontend is deployed on Vercel and the Flask backend is deployed on Render.

---

## ✨ Features

* 🔎 Search restaurants based on:

  * Cuisine
  * Budget
  * Location / Area
* ⭐ Restaurant rating-based recommendations
* 📊 Popularity considered using number of ratings
* 💰 Budget categorization
* 🍴 Cuisine-based filtering
* 📍 Area-based filtering
* ❤️ Favourite restaurants
* 🌙 Dark mode
* 📱 Responsive and user-friendly interface
* ⚡ REST API-based frontend-backend communication
* ☁️ Fully deployed application

---

## 🧠 How the Recommendation System Works

DineSpot uses a weighted recommendation approach to rank restaurants.

The recommendation process includes:

### 1. User Preferences

The user selects:

* Cuisine
* Budget
* Area

These preferences are sent from the React frontend to the Flask backend through an API request.

### 2. Data Filtering

The backend filters the restaurant dataset based on the selected preferences.

### 3. Restaurant Scoring

Restaurants are ranked using a weighted rating approach that considers:

* Restaurant rating
* Number of ratings
* Overall popularity

The recommendation score uses a weighted-rating formula inspired by the **IMDb-style weighted rating approach**.

Conceptually:

```text
Weighted Score =
(v / (v + m)) × R + (m / (v + m)) × C
```

Where:

* `R` = restaurant's average rating
* `v` = number of ratings for the restaurant
* `m` = minimum number of ratings required
* `C` = average rating across the dataset

This helps prevent restaurants with very few ratings from automatically ranking above restaurants with a stronger rating history.

---

## 🏗️ System Architecture

```text
                ┌──────────────────────┐
                │       User           │
                └──────────┬───────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │ React + Vite         │
                │ Frontend             │
                │      (Vercel)        │
                └──────────┬───────────┘
                           │
                    HTTP REST API
                           │
                           ▼
                ┌──────────────────────┐
                │ Flask Backend        │
                │      (Render)        │
                └──────────┬───────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │ Recommendation       │
                │ Engine                │
                │ Python + Pandas      │
                └──────────┬───────────┘
                           │
                           ▼
                ┌──────────────────────┐
                │ Cleaned Zomato       │
                │ Restaurant Dataset   │
                └──────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* HTML
* CSS
* JavaScript

### Backend

* Python
* Flask
* Flask-CORS
* Pandas

### Data & Recommendation

* Zomato restaurant dataset
* Data cleaning
* Filtering
* Weighted rating
* Recommendation scoring

### Deployment

* **Frontend:** Vercel
* **Backend:** Render
* **Version Control:** Git & GitHub

---

## 📁 Project Structure

```text
Dinespot_AI_Recommendation_System/
│
├── model/
│   └── zomato_cleaned.csv
│
├── public/
│
├── src/
│   ├── pages/
│   │   ├── Index.tsx
│   │   └── Explore.tsx
│   │
│   └── ...
│
├── utils/
│   └── recommender.py
│
├── app.py
├── requirements.txt
├── package.json
├── vite.config.ts
├── proctfile
├── .gitignore
└── README.md
```

---

## 🔌 API

### Recommendation Endpoint

```text
GET /recommend
```

### Parameters

| Parameter | Description               | Example        |
| --------- | ------------------------- | -------------- |
| `cuisine` | Preferred cuisine         | `south indian` |
| `budget`  | User's budget category    | `Low`          |
| `area`    | Preferred restaurant area | `koramangala`  |

### Example Request

```text
https://dinespot-backend-f80s.onrender.com/recommend?cuisine=south%20indian&budget=Low&area=koramangala
```

The API returns the recommended restaurants in JSON format.

---

## 🚀 Run the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/Gaurii15/Dinespot_AI_Recommendation_System.git
```

```bash
cd Dinespot_AI_Recommendation_System
```

---

### 2. Install frontend dependencies

```bash
npm install
```

---

### 3. Start the frontend

```bash
npm run dev
```

The Vite development server will provide a local URL, usually:

```text
http://localhost:8080
```

---

### 4. Install Python dependencies

Create a virtual environment if required:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

### 5. Start the Flask backend

```bash
python app.py
```

The backend will run locally at:

```text
http://127.0.0.1:5000
```

---

## 🔄 Application Flow

```text
User selects preferences
        ↓
React frontend collects filters
        ↓
GET request sent to Flask API
        ↓
Flask receives cuisine, budget & area
        ↓
Restaurant dataset is filtered
        ↓
Restaurants are scored
        ↓
Top recommendations returned as JSON
        ↓
React displays restaurant results
```

---

## 📊 Dataset

The project uses a cleaned version of a Zomato restaurant dataset.

The dataset contains information such as:

* Restaurant name
* Location
* Cuisine
* Average cost
* Restaurant rating
* Number of ratings

The data was cleaned and transformed before being used by the recommendation engine.

---

## 🎯 Project Objectives

The main objectives of DineSpot are to:

* Build a practical recommendation system
* Apply data preprocessing and filtering techniques
* Implement a weighted restaurant ranking algorithm
* Connect a Python recommendation engine with a modern frontend
* Build and deploy a complete full-stack application
* Provide an intuitive interface for restaurant discovery

---

## 🔮 Future Improvements

Possible future enhancements include:

* 🤖 Machine learning-based personalized recommendations
* 📍 Real-time location-based recommendations
* 🗺️ Google Maps integration
* 🍽️ More detailed restaurant profiles
* 🔐 User authentication
* ❤️ Cloud-based favourite lists
* 📈 Recommendation analytics
* 💬 AI-powered restaurant search
* 🔄 Continuous learning from user preferences

---

## 👩‍💻 Author

**Gauri Borse**

Computer Engineering Student | Data Analyst | Power BI | SQL | Python | Microsoft Fabric

**GitHub:**
https://github.com/Gaurii15

---

## ⭐ If you found this project interesting

Feel free to explore the repository and try the live application!

**DineSpot 🍽️ — Discover food you'll love, instantly.**
