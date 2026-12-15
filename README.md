Movie Ticket Booking Application | MERN Stack

Technologies: React.js, Context API, useReducer, Node.js, Express.js, MongoDB Atlas, Mongoose, REST APIs, JWT, bcrypt, Stripe, Mailgun

Designed, developed, and deployed a full-stack movie ticket booking platform enabling users to view movie and theatre listings, 
explore movie details (cast and ratings), view available shows, select specific seats, and complete ticket bookings.

Implemented role-based access control for three roles — Admin, Partner, and User — with role-specific permissions for managing movies, theatres, shows, and bookings.

Designed and developed RESTful APIs using Node.js and Express.js, integrating MongoDB Atlas with Mongoose for cloud-based data storage and management.

Implemented secure authentication and authorization using JWT with token expiration, bcrypt password hashing, and protected routes.

Implemented seat availability validation to prevent duplicate bookings of the same seat for a particular show.

Used React Context API and useReducer for centralized state management, handling authentication, loading, error, and data states across components.

Integrated Stripe for payment processing.

Developed a secure password reset workflow using token-based reset links and Mailgun to send password reset emails.

Built an AI chatbot using LangChain and the Groq API that answers natural-language queries about movies and seat availability.

Implemented LLM tool calling to fetch live data from MongoDB through backend APIs, enabling movie search by genre and rating and seat availability checks by movie and date.

Deployed the frontend on Netlify and backend on Render.
