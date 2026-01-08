CodeAlpha_JobBoard
 Job Board Platform API

A RESTful Backend API built with **Node.js**, **Express**, and **MongoDB** to manage job listings and candidate applications. 

## 🚀 Key Deliverables
* **Job Schema**: Created a Mongoose model to store job titles, companies, locations, and descriptions.
* **Application Schema**: Designed a database relationship to link candidate details to specific Job IDs.
* **Post Job Endpoint**: A POST route that validates and saves new job openings to MongoDB.
* **Search Logic**: A GET route with query parameters to filter jobs by title using Regex.
* **Application Logic**: An endpoint for candidates to submit their interest in a specific role.

## 🛠️ Technical Stack
* **Server**: Node.js & Express.js
* **Database**: MongoDB (Local)
* **Testing**: PowerShell (Invoke-RestMethod)

## 📂 Project Structure

backend/
├── models/
│   ├── Job.js         # Backend Model
│   └── Application.js # Backend Model
├── index.js           # API Logic & Routes
