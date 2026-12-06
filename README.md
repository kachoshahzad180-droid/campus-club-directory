# Campus Club Directory

A web application where university students can explore campus clubs, save their favorite clubs, and send join requests. Built with HTML, CSS, JavaScript and Firebase.

## Live Demo
https://campus-club-directory.vercel.app

## GitHub Repository
https://github.com/kachoshahzad180-droid/campus-club-directory

## Features
- Student Sign Up and Login (Firebase Authentication, Email/Password)
- Dashboard that displays available campus clubs (Cloud Firestore)
- Add / Remove favorite clubs
- Submit club join requests (duplicate requests are blocked)
- Firestore Security Rules to protect data

## Technologies Used
- HTML, CSS, JavaScript
- Firebase Authentication
- Cloud Firestore
- Vercel (deployment)

## Database Structure
- `users/{uid}`: email, role, createdAt
- `users/{uid}/favorites/{clubId}`: clubId, clubName, createdAt
- `clubs/{clubId}`: name, description
- `joinRequests/{requestId}`: studentId, studentEmail, clubId, clubName, status, createdAt

## Project Files
- `index.html`: page structure
- `style.css`: styling
- `app.js`: authentication, clubs, favorites and join requests logic
- `firebase.js`: Firebase configuration and initialization

## Firebase Project ID
campus-club-directory

## Author
Kacho Shehzad Hassan - S25BDOCS1M01145 - BSCS 4M
