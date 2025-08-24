Social Media Backend Project

Introduction

This project is a backend implementation of a social media platform, simulating core functionalities similar to Instagram or Twitter. It is built as part of an assignment to demonstrate skills in backend development, database design, and API creation.

Tech Stack





Node.js with Express.js: For building the server and handling API requests.



PostgreSQL: For relational database management.



MVC Architecture: Ensures clean separation of concerns between models, views, and controllers.



Thunder Client: Used for testing API endpoints.

Database Schema

The database schema includes the following entities and their relationships:





Users: Stores user information (e.g., username, email, password).



Posts: Stores user-created posts.



Comments: Stores comments on posts.



Likes: Tracks likes on posts.



Followers: Manages user-follower relationships.

ER Diagram Relationships





Users create Posts.



Posts can have multiple Comments and Likes.



Users can follow other Users.

API Endpoints

Below is a summary of the main API endpoints:

User APIs





POST /users/register: Create a new user account.



POST /users/login: Authenticate a user and return a token.



POST /users/follow: Follow another user.

Post APIs





POST /posts: Create a new post.



GET /posts: Retrieve all posts.



DELETE /posts/:id: Delete a specific post by ID.

Comment APIs





POST /comments: Add a comment to a post.



GET /comments/:postId: View all comments for a specific post.

Like APIs





POST /likes: Like a post.



DELETE /likes/:postId: Unlike a post.

Follower APIs





POST /followers: Follow a user.



DELETE /followers/:userId: Unfollow a user.

Setup Instructions





Clone the repository:

git clone <repository-url>
cd social-media-backend



Install dependencies:

npm install



Set up environment variables: Create a .env file in the root directory with the following:

DATABASE_URL=postgresql://<user>:<password>@<host>:<port>/<database>
PORT=3000



Run database migrations:

npm run migrate



Start the server:

npm start



Test APIs: Use Thunder Client or Postman to test the endpoints. Example:





POST /users/register with body:

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}

Bug Fix & Lessons Learned

During development, I encountered a critical bug where the is_deleted column was missing in the PostgreSQL database, causing API errors. This was resolved byproduct





Aligning the database schema with the application models.



Debugging and updating database migrations to include the missing column.

Key Takeaway: This experience emphasized the importance of synchronizing database schemas with model definitions and thoroughly testing migrations during development.

Folder Structure

social-media-backend/
├── controllers/    # Handles API logic
├── models/         # Database models
├── routes/         # API route definitions
├── migrations/     # Database migration files
├── .env            # Environment variables
├── package.json    # Project dependencies
├── README.md       # Project documentation
└── server.js       # Main server file

Conclusion

This project showcases a scalable social media backend with features like user authentication, CRUD operations, and relationships (comments, likes, followers). It demonstrates my ability to design clean APIs, debug complex issues, and structure backend projects for real-world applications.