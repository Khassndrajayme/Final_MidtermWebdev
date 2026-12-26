# CatSandraSM  

Welcome to CatSandraSM, your purr-fectly secure and cozy corner of the internet! 

I built CatSandraSM because I believe connecting with friends shouldn't mean sacrificing your privacy. Inspired by the cozy, easy-to-use feel of chat apps and designed with a soft, minimalist touch, this platform puts your safety first. No intrusive AI tracking, no data spying, just a lightweight space where you can share your thoughts, chat with your favorite people, and express yourself freely.

Whether you're here to check the main feed, catch up with your circle, or just enjoy a calm digital vibe, CatSandraSM keeps things simple, secure, and entirely yours. Make yourself at home!

Gossip well, because what happens in the litter box stays in the litter box.


A lightweight, privacy-focused social media application built with HTML, CSS, JavaScript (Axios), and a **FastAPI** + **SQLModel** (SQLite) backend.

## Features

1. **Authentication**
   - User signup and login with SHA-256 password hashing using `hashlib`.

2. **Authorization**
   - Only the owner of a post can update or delete it; checked by `user_id` on the backend.

3. **CRUD Feed**
   - Create, read, update, and delete posts stored in a SQLite database (with Create, Read, and Delete connected on the frontend).

4. **CORS Enabled**
   - Configured with `CORSMiddleware` so the frontend can safely communicate with the FastAPI backend using Axios.

## Project Structure

```text
MidtermWebdev-main/
├── app/
│   ├── __init__.py
│   ├── main.py          # FastAPI app, lifespan, CORSMiddleware, routers
│   ├── database.py      # SQLite connection and table creation
│   ├── models.py        # SQLModel tables (User, Post, LoginUser)
│   └── routers/
│       ├── __init__.py
│       ├── auth.py      # /auth/signup and /auth/login
│       └── posts.py     # /posts/ CRUD and authorization checks
├── assets/
│   └── img/
│       ├── AboutMe.png  # About Me navigation icon
│       ├── camera.png   # Header camera icon
│       ├── feed.png     # Feed navigation icon
│       ├── feed1.png    # Feed post image 1
│       ├── feed2.png    # Feed post image 2
│       ├── khassy1.png  # Profile highlight image 1
│       ├── khassy2.png  # Profile highlight image 2
│       ├── khassy3.png  # Profile highlight image 3
│       ├── logo.png     # CatSandraSM logo
│       ├── message.png  # Chat navigation icon
│       └── user.png     # Profile / user navigation icon
├── pages/
│   ├── about.html       # About page
│   ├── feed.html        # Feed page
│   ├── login.html       # Login page (connected to /auth/login)
│   ├── profile.html     # Profile page with logout button
│   └── signup.html      # Signup page (connected to /auth/signup)
├── src/
│   ├── css/style.css    # Global styles and Flexbox layouts
│   └── js/main.js       # Frontend logic and Axios API calls
├── index.html           # Main Chat page
├── database.db          # SQLite database
└── README.md            # Project documentation
