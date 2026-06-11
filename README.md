# Investment Calculator

## What is This Project?

This is a simple web app that helps you calculate how your investments will grow over time. You enter:
- Your starting amount
- How much you invest each year
- Your expected yearly return (interest rate)
- How many years you want to invest

Then it shows you a table with the results for each year, so you can see how much money you'll have!

## Technologies I Used

- **React** — A JavaScript library for building interactive user interfaces
- **Vite** — A fast build tool that makes development quick and smooth
- **JavaScript** — The programming language for the logic
- **CSS** — For styling and making it look nice

## What I Learned / Practiced

Working on this project, I practiced:
- Using React components to organize my code
- Managing state with `useState` hook to track user input
- Creating forms that update in real-time as users type
- Calculating and displaying data in a table format
- Passing data between components with props
- Writing functions that do complex math (investment calculations)

## How to Run the Project

### First Time Setup
1. Make sure you have **Node.js** installed on your computer
2. Open your terminal and go to the project folder
3. Run this command to install everything needed:
   ```
   npm install
   ```

### Start the Development Server
To see the project running while you code:
```
npm run dev
```
Then open the link it shows (usually `http://localhost:5173`) in your browser.

### Build for Production
When you're ready to share it:
```
npm run build
```

## Project Structure

Here's how my code is organized:

```
src/
├── App.jsx              → Main component that handles all the data
├── index.jsx            → Entry point (starts the app)
├── index.css            → Global styles
├── components/
│   ├── header.jsx       → Title and description at the top
│   ├── user.jsx         → Form where users enter their numbers
│   ├── result.jsx       → Shows the results table
│   └── table.jsx        → Individual table rows
└── util/
    └── investment.js    → Math functions for calculations
```

## Did I Use AI?

I used GitHub Copilot to help me with coding tips and debugging while building this project. However, I wrote all the main logic and structure myself!

## What's Next?

Some ideas I could add to make it better:
- Save results to download as a CSV file
- Add charts/graphs to visualize the growth
- Let users compare different investment scenarios
- Mobile-friendly design improvements

## Notes

This was a great learning project for me to practice React basics and state management. If you find any bugs or have suggestions, feel free to let me know!
