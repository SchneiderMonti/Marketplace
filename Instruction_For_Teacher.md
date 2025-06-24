# ▶️ 1. Setup Instructions

- cd backend
- npm install
- node app.js


- cd ../frontend
- npm install
- npm run dev

# 🔑 2. Credentials
- Data Base Credentials should be in the .env as well
- If no .env file exists in the repository, just create one and copy & paste the following in there:


- DB_USERNAME=cc241026 
- DB_PASSWORD=Cz7-Um0+Ju8- 
- ACCESS_TOKEN_SECRET=8e426e342c58ad0d63f54e0b99a7c65288ae038239ffe791a395152661759a8577b03ba6182890aa0e7fcb9104fef6afc8357bf523b289891f300c980fad3ef0 
- BACKEND_URL=https://cc241026-10678.node.fhstp.cc

## For the webpage login:
- User 1: 
  - Email: michael@grading.now
  - Password: asdf
  - **Usage**: A new User you can test to see what the app looks like for a new user.  

- User 2:
  - Email: admin@admin.com
  - Password: admin
  - **Usage**: The user that currently has all the Miniatures uploaded. Good for testing the Profile page with "My Miniatures", "My Incoming Requests", and so on..
  
- User 3: (Optional)
  - Email: admin2@admin.com
  - Password: admin
  - **Usage**: To see what it looks like when there are existing outgoing Requests and bought items

# 🧭 3. User Flow for Grading
(User1)
- From the Homepage (After login w/ User 1) navigate to Warhammer 40k by pressing the first picture - you will only be able to do surface level interactions with the app without login
- Try out the filtering and search options by searching for "Space Marine"
- Place a bidding or a request on any Miniature
- Upload a Miniature
- Look at it on the Marketplace
- Navigate to your Profile and see the Miniature you uploaded
- Go to outgoing Requests to see your Request
- Bidding requests (only!) will be displayed on the Miniatures Detailed page
- (Optional) Change your user or Miniature

(User2)
- Login and Navigate to your Profile
- Go to incoming Requests and accept the request you have placed with User 1 (Usually only after email exchange)
- See that it is now in sold items
- (optional) Delete one of the existing Miniatures

IF you want to check now the Miniature you sold with user2 is now in the bought Miniatures of user1.

# Notes:
- I am fully aware that you can place a bid or request on your own miniature. I did not address this bug (feature?) any further since it has not benefit to the seller whatsoever.
- Regarding MVC and comments: On each of the three directories (Controllers, Models and Components) i only commented the most important things on the hierarchical first view Files. Otherwise this would lead to redundant comments
- Special snippets of code that are outstanding are of course commented on