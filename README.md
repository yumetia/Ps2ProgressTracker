# 🎮 PS2 Progress Tracker

A web application that allows users to track their progression across PlayStation 2 games.  
Built with **Next.js**, **PostgreSQL**, and containerized with **Docker**.  
Designed with scalability in mind — future automation via **webhooks** and optional dedicated backend API (AdonisJS or Laravel).

---

## 📌 Project Vision

The goal of **PS2 Progress Tracker** is to provide a centralized platform where users can:

- Track completion progress for PS2 games
- Manage personal game lists
- Monitor achievements / milestones
- Visualize progression stats
- Automate updates via webhooks (planned feature)

This project is structured to evolve into a modular system with optional backend API separation.

---

## 🏗️ Architecture Overview

### Current Stack

- **Frontend:** Next.js (App Router)
- **Database:** PostgreSQL
- **Containerization:** Docker / Docker Compose

### Optional / Future Stack

- **Backend API:**  
  - AdonisJS (Node.js MVC framework)  
  - OR Laravel (PHP MVC framework)
- **Automation:** Webhook-based integrations
- **Authentication:** JWT / Session-based auth
- **ORM:** Prisma or equivalent

---

Docker will orchestrate:
- Web application
- Database
- (Future) API service

---


