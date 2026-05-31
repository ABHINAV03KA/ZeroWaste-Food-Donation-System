# ZeroWaste - Food Donation Management System

## Overview

ZeroWaste is a Full Stack Food Donation Management System built using Spring Boot, React, PostgreSQL, and JWT Authentication.

The system helps reduce food waste by connecting Hotels, NGOs, Volunteers, and Administrators through a role-based workflow.

---

## Features

### Authentication & Security

* JWT Authentication
* Spring Security
* Role-Based Authorization
* Protected Routes
* Password Encryption

### Donation Management

* Create Food Donations
* Claim Donations
* Mark Donations as Delivered
* Donation Status Tracking

### Dashboard

* Admin Analytics Dashboard
* Donation Statistics
* Charts and Visualizations

### Additional Features

* Search Donations
* Filter Donations
* Pagination
* Validation
* Global Exception Handling
* Custom Exceptions
* Audit Fields
* Responsive UI
* 403 Access Denied Page
* 404 Not Found Page

---

## User Roles

### HOTEL

* Create Food Donations

### NGO

* View Available Donations
* Claim Donations

### VOLUNTEER

* View Claimed Donations
* Mark Donations as Delivered

### ADMIN

* View All Donations
* Monitor System Analytics

---

## Donation Workflow

Hotel Creates Donation

↓

Donation Status = AVAILABLE

↓

NGO Claims Donation

↓

Donation Status = CLAIMED

↓

Volunteer Delivers Donation

↓

Donation Status = DELIVERED

---

## Technology Stack

### Backend

* Java
* Spring Boot
* Spring Security
* Spring Data JPA
* JWT Authentication
* Maven

### Frontend

* React
* Vite
* Tailwind CSS
* Axios
* React Router
* React Hot Toast
* Recharts

### Database

* PostgreSQL

---

## Project Structure

### Backend

```text
controller
service
repository
entity
dto
security
exception
config
```

### Frontend

```text
pages
components
services
routes
utils
```

---

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Donations

GET /api/donations

POST /api/donations

PUT /api/donations/{id}/claim

PUT /api/donations/{id}/delivered

GET /api/donations/all

GET /api/donations/stats

---

## Validation

Implemented using Jakarta Bean Validation:

* @NotBlank
* @NotNull
* @Positive
* @Valid

---

## Exception Handling

Implemented using:

* @RestControllerAdvice
* Custom Exceptions
* Global Exception Handling

---

## Audit Fields

Automatically maintained:

* createdAt
* updatedAt

Using:

* @PrePersist
* @PreUpdate

---

## Future Enhancements

* Email Notifications
* Image Upload
* Docker Support
* Cloud Deployment

---

## Author

Abhinav

Java Full Stack Developer
