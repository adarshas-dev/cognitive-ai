# Cognitive AI Frontend

This is the frontend application for the Cognitive AI Learning Platform. It is built using React and Vite, featuring a sleek, modern glassmorphism design.

## 🚀 Workflow & How to Use

1. **Upload Page (`/`)**: Drag and drop your PDF study materials into the upload box. Before generating, use the slider to select the desired number of flashcards and pick a difficulty level (Easy, Medium, Hard).
2. **Study Page (`/study`)**: After generation, you can review the flashcards. Click on the 3D cards to flip them and see the correct answer. You can also type your own answer and click "Check Answer" to receive instant AI evaluation (Correct, Partially Correct, or Incorrect).
3. **Quiz Page (`/quiz`)**: Test your knowledge formally. The app will ask you each question sequentially. Type your answers, submit them for evaluation, and track your score throughout the quiz!

## 💻 Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   Ensure your `.env` file points to the backend API correctly:
   ```env
   VITE_API_URL=http://127.0.0.1:8080/api
   VITE_QUIZ_WAIT_TIME_MS=5000
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

## 🎨 UI/UX Highlights
- **Premium Glassmorphism**: High-quality dark mode with vibrant gradient backgrounds and blurred UI panels.
- **Dynamic Educational Feedback**: Uses unified color-coded boxes (Emerald, Amber, Rose) to immediately provide visual context for your answers.
- **Fluid Micro-Animations**: Includes responsive hover states, smooth 3D card flipping, and seamless page transitions.
