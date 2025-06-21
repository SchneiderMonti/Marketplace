# SS2025_CCL_CC241026



## Day 1 - [10.06]


✅ What I worked on today:
- Basic Setup of everything
- Implemented parts of the MVC (Users, Miniatures, some logic)
- Started working on the Frontend: Menu Bar, Login Page
- Implemented Image Upload of Miniatures
- Login Logic - JWT via cookies

💡 Biggest learning:
  - JWT should be sent via cookies - security reasons!
  - better understanding after some trial & error of ERD
  - basic understanding of how image upload works

❌ Biggest mistake/blocker:
  - SQL queries often got me stuck with errors like:
  - "cannot be null"
  - "Incorrect integer value: 'false'"
  - "Duplicate entry '1'"

📌 Notes for tomorrow:
  - Working on displaying wares
  - implementing further basic functionality like "editing", etc..
  - Considering further restructuring of data tables

## Day 2 - [11.06]
✅ What I worked on today:
- Created a functional Homepage
- Current User is now stored in localStorage for UX Purpose
- Use Context so User is accessable throughout the app
- Combining the miniatures and images table - display them on Marketplace
- added the /minis/:id route for detailed views
- added Marketplace separation by game
- editing your user Profile is done!
  
💡 Biggest learning:
- Better Understanding of React in general
- Rendering scopes (When does what get rendered)
- if you want to MaxAGE a cookie you NEED the same cookie options like HTTPonly, samesite, secure, otherwise it will not work!!!!
  
❌ Biggest mistake/blocker:
- React Rendering :(
- "mounting multiple components which require backend querys gave me a hard time since there is no async rendering"
- The NavBar should be different on different Conditions - wasted some time there and it's still not finished
- Queries take me some time to get right and to combine different tables
- LOGOUT Function: i was struggling with "deleting" the cookie - figured it out eventually

📌 Notes for tomorrow:
- Took notes today what the tables still need.. time to restructure that as well..
- After that.. implement (again) more functionality like bidding/buying!!!
- on the MinisDetail Page needs to be an option for bidding or buying
- Need to add a ShoppingCart!

## Day 3 - [12.06]
✅ What I worked on today:
- Reworked the miniature Data Table so user can place biddings on miniatures
- Also users can now add miniatures to their shopping carts!
- Started with styling what i currently have
- Changed some things on the NavBar like dropdown and Icon.svg
- Overall was the least productive day atp
  
💡 Biggest learning:
- I used the localStorage to keep track of the users shopping cart
- Sometimes using a different class is better than to work with variants of a class in css
- That i really like working on one feature from start to finish instead of creating the whole backend and then going to the Frontend.. And i think i need to change that in the future..
  
❌ Biggest mistake/blocker:
- Arrays inside arrays inside arrays screwed me over (ShoppingCart)
- sql queries are getting out of hand.. (Uploading a miniature)
  
📌 Notes for tomorrow:
- Look at what remaining routes i need
- No styling tomorrow just trying to finish backend
- Add buying with soft delete (isBought)
- will need one more table with bought items from userId etc..

## Day 4 - [13.06]
✅ What I worked on today:
- Added buying miniatures / Items in the shopping Cart get deleted and purchases table gets updated
- Added 3 new pages: Sold Items / What you currently sell / Bought Items for users to check their transactions
  
💡 Biggest learning:
- My ERD was not thought through AT ALL. I tried to handle most things with the least possible tables i could manage and that came to bite my neck.
  
❌ Biggest mistake/blocker:
- The user Flow doesn't actually make sense i think. I don't want users to be able to buy instantly - what prevents them from not actually buying it later on? So i want the seller to get requests from people and to choose who's the best customer - i need to do some rework on that.
  
📌 Notes for tomorrow:
- Rework some of the queries in order to get a better user flow.

##Day 5 - [14.06]
✅ What I worked on today:
- Yes i worked on Saturday - not just a little but i've rebuilt the data Tables to be more split up in order to have an easier life.
- Redrew my ERD to make better sense of everything.
- Created a better distribution of tasks! 3 new tables that handle buy Requests, biddings and actual purchases
  
💡 Biggest learning:
- Splitting up data tables in functionality makes the most sense.
- Distribution of tasks = very essential - better think of that stuff beforehand

❌ Biggest mistake/blocker:
- Nothing - just reworking things i've done so far

📌 Notes for tomorrow:
- I want the seller to be able to choose which buyer actually got the product.
- i need a page for users to see which Products they have purchased and which they sold
- i need a functioning auction system
- The Mini Detail Page needs some styling

## Day 6 - [16.06]
✅ What I worked on today:
- Users can update their miniatures and add other pictures
- users can delete their miniatures
- users can delete their profiles => cascades into deleting their miniatures AND the requests/biddings
- deleting a user still needs some work
- Added a multi step form wizard for uploading miniatures
- Added a lot of styling and UX (redirects, buttons, cta's, etc..)
- Added some minor changes to the queries
- Filter and Search options on the Marketplace
  
💡 Biggest learning:
- Accessibility restricted me in design.. Should have had the full scope in mind when doing my prototype
- Also a mobile prototype would have been nice to have from the start

❌ Biggest mistake/blocker:
- Nothing too bad.. I was going through it easily - occasionally syntax screwed me over but nothing serious

📌 Notes for tomorrow:
- Go through WCAG! and hosting!

## Day 7 - [17.06]
✅ What I worked on today:
- Hosting the page on Campus Cloud - finicky but i figured (and mastered) it soon enough (6 hours)
- Implementing WCAG standards with lighthouse
- Added again, a lot of styling.
  
💡 Biggest learning:
- Campus cloud is a #'!;% but i figured it out eventually
- WCAG *might* restrict your design if you don't implement it from the start

❌ Biggest mistake/blocker:
- Campus Cloud of course.. Took me 6 hours to figure out

📌 Notes for tomorrow:
- Figure out if there are any unhandled error's or bugs

## Day 8 - [17.06]
✅ What I worked on today:
- Wrote an instruction for other on how to host your Project on Campus Cloud on one Instance
- Fine tuning of my app
- Helped others with their Projects
  
💡 Biggest learning:
- I think it's interesting to see how other people code, how they handle the syntax and tackle problems

❌ Biggest mistake/blocker:
- Something i saw in other peoples code: Setting up your Project to be environment-based configured is essential when it comes to debugging! This can be a make the difference between 10 minutes or 2 hours.

- 📌 Notes for tomorrow:
- Preparing the presentation and see if everything still works.

## Day 9 - [18.06]
✅ What I worked on today:
- Woke up to see my server was still running but the database connection was cut. After some research found out i should have used pool based data base setup. So i've spent some time doing that.
  
💡 Biggest learning:
- A Pool based data base setup requires the model to be async/await based queries instead of callback functions.. so there i go rewriting every single function 

❌ Biggest mistake/blocker:
- I rewrote every single query function in my models to be async/await instead of callbacks..

📌 Notes for tomorrow:
- Presentation!


# CCL_2 Reflection

### 🌟 What worked well for you during the CCL?
- **Time management**: Coming from management i know what is essential to make something work to a certain deadline. Being consistent and disciplined in these two weeks was crucial and something i managed well. Also given the structure of the CCL by you :) (Backend deadline, frontend deadline, check-ins, etc..) I was able to be done with certain parts whenever i achieved to be done and i was done with the project 2 days beforehand, giving me time for testing, bug fixing and some quality of life improvements.
- **Meeting my own expectations**: With no prior knowledge of Full stack development and learning coding for less than a year i think was concerned about how much i was actually able to do in these two weeks. But after the first week when i started to work on the frontend and i saw my application come to life i was proud to see, what i have actually learned in the timespan from September 24 till now. 
- **Learning while working**: I was also concerned about the implementation of concepts i knew nothing about (like picture upload). But at the very end i was proud to see how quick i was to grasp the fundamental understanding of different concepts. Implementing them and to finally see them function and actually work! Expanding my knowledge while i am doing something brings me joy.
- **Confidence**: Overall i think the CCL was a great confidence boost for me. Seeing what i am able to do within such a short time, seeing that my biggest struggle wasn't myself, never stressing out about anything, taking my time to help others, taking my time to learn new concepts. All these things gave me great confidence and made me realize i am at the right place here. 

### 🧩 What were your biggest challenges or struggles?
- **lack of Planning**: I think the biggest roadblock was the lack of planning in the beginning. I didn't know a well thought through concept goes a way this long. First i stumbled over the ERD which, after a week or so, came back to bite me in the neck since i handled almost everything with two tables. So after one week i redrew my whole ERD diagram and started splitting up the tables to have a good distribution of tasks. Bidding was handled in a table called bidding, requests in requests and purchases in purchases. Not everything in the miniatures table.
- **Marketplace logic**: The second thing also relates to a lack of planning: I didn't think through the logic of my marketplace. User were just able to buy something and it would disappear from the market. But what prevents them from not paying, deleting the account, or just not responding to messages? Absolutely nothing. So i cam up with a better (and frankly bigger) solution. Adding the requesting and leaving comments on a request so the seller could choose a buyer. Of course this had to come with some "Quality of life" improvements like, deleting existing requests on an item when it's sold, adding a "bought" and a "sold" page, and so on..
- **Sleep**: If i were to do the CCL all over again, i'd do the same mistake (for sure!). Staying up until 1 am, working on the code just because i enjoyed it. And regretting it on the next day (Chronically waking up at 6am). That's just because i enjoy what we are doing here at the fh so i don't see (or look for) a solution.

### 🔍 What did you manage to understand better during these two weeks?
- is everything enough of an answer?
- **Backend/Frontend routes**: I started to understand what a backend route and what a frontend actually is.. So working the first time on a full stack application showed me how important it is to actually understand the difference between these two. Knowing the capabilities of both a backend route and a frontend route allowed me to work more dynamically and with security in mind - which was nice. Before that i was always concerned about whether something is actually secure or badly executed. 
- **Postman**: My general approach was to build a certain functionality in my backend and to instantly create a frontend component and check if it works. Only after the first week i figured out why postman is awesome to use. It helped me debugging, checking what type of data is received, what to expect in the frontend and at the very end it helped me build queries like it was never a problem. I wish i had that understanding before starting with the project.
- **Workflow**: One thing i started to understand better is myself, or let's say the way i work. I tend to try to tackle all the problems at once and if a new problem pops up - it has my attention (might be ADHD idk). I figured this is a real issue i want to address in the future. Best thing would probably be a well organized excel sheet with tasks i can go through step by step. Not a big reveal but i think here i started to notice how important it is in coding!
- **AI**: Of course i used AI for this project, namely ChatGPT and Cursor which doesn't mean this is a vibe-coding project. Not at all - i first started to use ChatGPT for brainstorming and for challenging my ideas but it was only later where i used them for coding as well. It was then when it came in real handy, utilizing it for redundant procedures which i could manage but were time-consuming.
- **Express w/ React**: at the very end when it came to hosting i struggled for some hours. It was then when i started to understand how express actually works and what it needs me to do to work properly. Therefore i was able to use Express to run my React Project on the same Server Instance as the backend.

### 🕳️ What do you still struggle with?
- **SQL**: It's not that i inherently struggle with SQL or with the logic behind that. It's more when it came to big queries like my miniatures, where i update 15 rows at once, it was hard to work with that syntax. I have to say, changing them to be async/await made my life a little bit easier but it's still hard to read / maintain.
- **Database**: In my project i use 5 different tables, and all of them have at least one foreign key. Instead of having a ton of functionality in my backend where e.x.: "a user deletes his account => all his miniatures get deleted => all the pictures of his miniatures get deleted => and so on" i worked with cascading data tables. Setting these tables up in PHP was also something i mainly outsourced to the internet or asked ChatGPT to do. So this is something i might want to look into further as well.
- **Debugging**: Not a big surprise.. I got way better with it. At the end of the two weeks i was able to help a lot of other people with their codes but still there were times when i was either struggling to read error messages or to figure out where errors even come from in the first place. 

### 🚀 Looking back to the start of the semester: Did you think you’d be able to build the app you delivered? Why or why not?
- **We fear what we do not understand**: Looking back at the start of this study program as i mentioned earlier, i would have never guessed. **BUT** looking back at the start of this semester i was sure Michael would lead us there. There were times where i was a little worried about how everything will come together at the very end (Backend + Frontend) but curiosity came ahead of me and i started digging into it - leaving me more calm and encouraged. I was not sure about how it might turn out but this was fuel for me to figure it out and see for myself.

### 👁️ What differs from your Prototype and your actual App?
- I needed to add this since there were some changes:
- **Shopping Cart**: Due to my lack of planning the overall knowledge, i had to get rid of the "Shopping Cart" logic which was implemented at one point. I figured that users should not be able to directly buy miniatures but only send requests with a message to the seller.
- **Discussions**: In my Prototype was a Menu option for discussions, which i had to get rid of in the very end due to a lack of time for implementation. 
- **Quality of life improvements**: On multiple pages i had to accent some aspects of text with different colors to have a better UX. Eye-catchers for prices, auctions, labels, etc..
- **Marketplace**: 2 Things: First, I added a search Bar because - second, i had to get of some filtering options
- **Profile**: I added "Items Bought" and "Items Sold" to the Profile so users can see what they have sold and bought (obvious one - should have been in the prototype)
- **Colors**: I had to change some Colors, mainly of buttons in order to achieve the WCAG AAA standard. 
- **Overall**: I think besides some additional minor changes this concludes the differences between prototype and actual app. At the very end i think i have almost achieved an identical look. 