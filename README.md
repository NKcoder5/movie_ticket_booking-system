# 🎬 CineBook - Movie Booking Ecosystem
### A Premium Multi-Role Digital Cinema & Revenue Management Platform

[![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Jinja2](https://img.shields.io/badge/Jinja2-B41717?style=for-the-badge&logo=jinja&logoColor=white)](https://jinja.palletsprojects.com/)

**CineBook** is an enterprise-grade Movie Booking Management System designed to revolutionize the cinema-going experience. From interactive seat selection for move buffs to deep revenue analytics for theatre owners, CineBook provides a unified, secure, and incredibly fast digital marketplace for the modern entertainment industry.

---

## 🚀 Key Modules & Capabilities

### 🎟️ Customer Booking Experience
*   **Interactive Seat Mapping**: Real-time seat availability with a visual grid—pick your perfect spot in seconds.
*   **Smart Discovery**: Filter movies by genre, language, theatre location, and showtime.
*   **Booking Governance**: Secure ticket reservation with instant digital confirmations and booking history tracking.

### 🎭 Theatre Management Suite
*   **Executive Dashboard**: Real-time monitoring of daily revenue, seat occupancy rates, and showtime performance.
*   **Dynamic Scheduling**: Manage multiple screens, add new releases, and set flexible pricing on-the-fly.
*   **Revenue Analytics**: Professional financial reporting showing daily, weekly, and monthly growth trends.

### 🛡️ Administrative Command Center
*   **Theatre Onboarding**: A rigorous verification workflow for approving new cinema partners.
*   **Content Moderation**: Centralized oversight of movie listings, user reviews, and platform ratings.
*   **Platform Oversight**: High-level system forensics, user management, and dispute resolution.

---

## 🎨 Design Aesthetics
*   **Cinematic UI**: A dark-themed, high-contrast interface designed to evoke the feeling of a premium cinema.
*   **Responsive Precision**: Built with Bootstrap for a buttery-smooth experience on smartphones, tablets, and desktops.
*   **Intuitive Navigation**: Zero-friction user flows from movie discovery to final payment.

---

## 🛠️ Technology Stack
*   **Backend**: Python / Flask (RESTful Architecture)
*   **Database**: Flask-SQLAlchemy with SQLite (Scalable to PostgreSQL)
*   **Authentication**: Flask-Login with secure password hashing (BCrypt)
*   **Templating**: Jinja2 (Dynamic Server-Side Rendering)
*   **Frontend**: HTML5, CSS3, JavaScript, Bootstrap

---

## ⚡ Performance Engineering
*   **Atomic Reservations**: The booking engine uses database-level constraints to prevent double-booking of the same seat during concurrent sessions.
*   **Optimized Queries**: Eager loading of showtime and theatre data via SQLAlchemy's `joinedload` to eliminate N+1 query overhead.
*   **Stateless Scaling**: Designed to support over 500 concurrent users with sub-2s response times.

---

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/NKcoder5/movie_ticket_booking-system.git
   cd movie_ticket_booking-system
   ```

2. **Setup Virtual Environment & Install Dependencies**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Launch Application**:
   ```bash
   python app.py
   ```

4. **Access System**:
   *   Visit `http://localhost:5000`
   *   **Demo Credentials**: 
       *   *Customer*: `test@gmail.com` / `test123`
       *   *Theatre*: `theatre@cinemax.com` / `theatre123`
       *   *Admin*: `admin` / `admin123`

---

## 📄 License
Licensed under the **MIT License**.

---
*Created with ❤️ for the Future of Cinema.*
