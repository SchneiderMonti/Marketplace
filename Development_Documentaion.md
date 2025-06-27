# 💻 Hosting Setup

### Where and how did you host your app?
I hosted my full-stack web application on the Campus Cloud of the University of Applied Science St. Pölten. The Campus Cloud provides a Server Instance that runs Node. Bot backend and frontend run on this instance. I used this because it was a requirement of the Creative Code Lab!

### What tools/services did you use for your app?
- Backend: Node.js with Express.
- Frontend: React application hosted on CC as a static site.
- Database: MySQL database hosted on PHPmyAdmin.
- Storage: Images are handled locally - meaning the storage of the images is on the backend /uploads.

### How did you deploy the frontend and backend?
- I deployed the backend to the Node instance and used Express to serve the static build of the React app. I also configured a fallback route in Express to ensure that client-side routing in React (e.g., /minis/:id) works correctly without causing server errors.

# 🏗️ Project Architecture

Here i provide a overview of the most important files in my project
<pre><code>
/backend
├── controllers/                    #Controller of the MVC
    ├── biddingController/              #handles all the bidding requests (place bid, get all bids, etc..)
    ├── miniatureController/            #handles all the miniature requests (get minis, upload minis, update minis, etc..)
    ├── purchaseController/             #handles all purchases (finalize purchase, get my purchases, etc..)
    ├── requestController/              #handles requests (send a requests, get me requests, get requests from others, etc..)
    └── userController/                 #handles all the user requests (get my user, update user, delete user, etc..)
├── models/                         #Model of the MVC - handles all queries of
    ├── biddingModel/                   #biddings
    ├── miniatureModel/                 #miniatures
    ├── purchaseModel/                  #purchases
    ├── requestModel/                   #requests
    └── userModel/                      #users
├── routes/                         #All the routes
    ├── index.js/                       #handles only login and logout
    ├── miniature.js/                   #everything miniature related
    └── users.js/                       #everything user related
├── services/                       #Additional Middleware 
    ├── authentication.js/              #authentication of users when log in AND protected routes
    ├── database.js/                    #data base setup - create a database pool
    └── uploadConfig.js/                #Uploading of images
├── uploads/                        #folder where uploaded images are stored
├── .env                            #My darkest secrets (Database & AccessTokenSecret
└── app.js/                         #Configuration of my modules (Express, cors, Express for Node Server Hosting)

/frontend
├── dist/                           #My current version of the built React Application
├── public/                         #Includes the vite.svg
├── src/                            #Contains all the components, assets and services used
    ├── assets/                         #static Icons and pictures i used in the frontend 
    ├── components/                     #All my components (pages) like Homepage, Marketplace, login page, and so on
    └── services/                       #Contains my API Services to connect the backend with the frontend
├── App.css/                        #Includes ALL the styling of the app (Desktop & Mobile view)
├── App.jsx/                        #Loads all the loaded Components of my app
└── main.jsx/                       #Loads whatever is in App.jsx
</code></pre>

# 👤 User Interaction Overview

### What problem does your solution solve? 
- Hive Bazaar is a online Marketplace for Warhammer Tabletop enthusiasts. Here you can search for miniatures to expand your army or upload yours to sell. Once a user posts a Miniature it will automatically appear on the marketplace. You can decide to sell a miniature for a fixed price or to host an auction where other users can bid on it. When another User places a bid or sends a request it will appear on your profile together with an email address where the seller can get in contact with the buyer. Once everything is settled the seller can choose to accept the request from the buyer, placing the item in his sold list and also in the bought list of the buyer.
### What is the main purpose?
The main purpose is to have a cheaper alternative to the actual Games-Workshop Online Shop with more options to choose from.
- Stopped playing the game and sitting on a literal gold mine? => HiveBazaar
- Too lazy to paint your own miniatures? => HiveBazaar
- Looking for pencils or colors but don't want to pay 400$? => HiveBazaar
- Looking for Trophy Pieces which usually are hard to find? => HiveBazaar
- Not sure if you want to get into the hobby and want a cheap entrance point? => HiveBazaar
### What features should I test?
On the Homepage the User got three different Game Options to choose from. Once decided he will be led to the regarding Marketplace where options to filter or search, options to upload a miniature and the existing Miniatures on the Marketplace appear. The NavBar also suggests for registration or login. 
- Try sending a request to an existing miniature
- Try place a bidding on an existing Miniature
- Try going to your profile and see what requests you have sent
- Upload your Miniature and see on your Profile under "My Miniatures" what Miniatures you have uploaded
- There you will also see if other users have interacted with your Miniatures
### What is the main flow?
The Main flow will be dependent on the user whether he wants to browse the Marketplace OR sell miniatures. A flow would look something like this.
- Choosing a game mode 
- Browsing the Marketplace
- Choosing a Miniature and sending a request/bid
- Waiting for the seller to get in contact me
- if he chooses me as a buyer, he can select me in his request feed
- Now that i'll buy a mini - i also need money
- so i go to the Marketplace and upload my Miniature and the same procedure happens in reverse.
### Any design decisions you want to highlight?
- Search and filter features on the Marketplace
- Responsiveness on the Profile => Outgoing Requests / incoming Requests / Sold and Bought Items
### Any known issues or limitations?
- Users can send requests and a bidding on their own Miniatures. Kind of an oversight but on the other hand will the seller not profit from that 