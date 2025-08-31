# Kenya Food Rescue Platform - MVP Package

## Overview
This MVP demonstrates a production-ready platform for redistributing surplus food in Kenya, connecting restaurants, NGOs, and volunteers. It is optimized for low-bandwidth, supports M-Pesa, and is multilingual.

## Structure
- `/docs`: Project description, architecture, features, data flow, impact metrics, roadmap, MVP plan
- `/frontend`: React.js mobile-first web app (English, Kiswahili, Sheng)
- `/backend`: Django REST API (PostgreSQL, JWT, M-Pesa mock)
- `/data`: Demo data (restaurants, NGOs, transactions)
- `/presentation`: Pitch slides, dashboard mockup

## Running the Demo Locally

### Backend (Django)
1. Install Python 3.10+, PostgreSQL, and Node.js
2. Create a virtual environment:
   ```cmd
   python -m venv venv
   venv\Scripts\activate
   ```
3. Install dependencies:
   ```cmd
   pip install django djangorestframework djangorestframework-simplejwt psycopg2
   ```
4. Set up PostgreSQL database `hackamilli` (user: `postgres`, password: `postgres`)
5. Run migrations:
   ```cmd
   python manage.py makemigrations api
   python manage.py migrate
   ```
6. Start backend server:
   ```cmd
   python manage.py runserver
   ```

### Frontend (React)
1. Navigate to `/frontend` and initialize React app:
   ```cmd
   npx create-react-app .
   ```
2. Replace generated files with provided MVP code
3. Install dependencies (if needed):
   ```cmd
   npm install
   ```
4. Start frontend:
   ```cmd
   npm start
   ```

### Demo Data
- Use `/data/restaurants.json`, `/data/ngos.json`, `/data/transactions.json` for pre-populated demo

### Presentation
- See `/presentation/pitch_slides.md` and `/presentation/dashboard_mockup.md` for pitch materials

## Demo Flow
- Restaurant posts surplus food
- NGO claims listing
- Pickup logged (option for delivery partner)
- Dashboard updates metrics

## Notes
- All code and docs are optimized for Kenya context
- M-Pesa integration is mocked for demo
- Multilingual UI: English, Kiswahili, Sheng

---

For questions or support, contact the hackathon team!
