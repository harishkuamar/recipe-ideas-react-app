🍽️ React Recipe Search Application

This is a React-based web application that helps users discover delicious recipes in two ways — by entering the ingredients they already have or by searching directly for a dish name. The app provides intelligent suggestions using OpenAI LLM and fetches detailed recipe information from TheMealDB API.

✨ Key Features

🔍 Search by Ingredients
Users can input one or more ingredients (e.g., chicken, onion) and the app will suggest recipes that can be prepared using those items.

🍲 Search by Food Name
Allows users to search recipes by directly typing the name of a dish (e.g., Pasta, Biryani).

🤖 AI-Powered Suggestions
The app integrates OpenAI’s Large Language Model to recommend creative meal ideas and suggest alternatives, making cooking more exciting and user-friendly.

📖 Detailed Recipe Information
For every recipe, users can view:

Cooking instructions

Ingredients list

Category & cuisine type

YouTube tutorial link (if available)

🎨 Modern User Interface
The application is designed with a responsive, minimal, and intuitive UI, making it easy to use across devices (desktop, tablet, mobile).

🛠️ Tech Stack

Frontend: React (for building the UI), CSS (for styling)

APIs Integrated:

OpenAI LLM → for smart meal ideas & recommendations

TheMealDB API → for fetching actual recipes, ingredients, and instructions

🚀 Getting Started

Clone the repository:

git clone https://github.com/your-username/recipe-app.git
cd recipe-app


Install dependencies:

npm install


Run the app locally:

npm start


Build for deployment:

npm run build
