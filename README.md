# Kenya Food Redistribution Platform

## Project Overview
This repository contains the MVP for a food redistribution platform connecting restaurants with surplus food to NGOs in Kenya. The platform aims to reduce food waste while addressing food insecurity in local communities.

## Repository Structure
- `/MVP_Package` - The main MVP implementation
  - `/backend` - Django-based backend API
  - `/frontend` - React-based frontend
  - `/deployment` - Deployment, monitoring, and operational scripts
  - `/presentation` - Pitch materials and mockups

## Key Features
- Restaurant user flow for listing surplus food
- NGO user flow for claiming and distributing food
- Public impact dashboard showing metrics
- SMS notification system
- M-Pesa integration for micro-payments
- Comprehensive monitoring and disaster recovery

## Getting Started

### Prerequisites
- Node.js 16+
- Python 3.9+
- Docker and Docker Compose
- PostgreSQL (if running locally without Docker)

### Development Setup
1. Clone this repository
2. Set up the backend:
   ```bash
   cd MVP_Package/backend
   cp .env.example .env  # Configure with your settings
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver
   ```

3. Set up the frontend:
   ```bash
   cd MVP_Package/frontend
   npm install
   npm start
   ```

### Deployment
For production deployment, refer to the comprehensive guide in `/MVP_Package/deployment/deployment_guide.md`.

## Contributing
Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
