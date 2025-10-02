# 6 Thinking Hats Application

This is a web application designed to facilitate brainstorming sessions using the Six Thinking Hats methodology.

## Features

- **Session Customization:** Set a session title and configure the order and duration for each thinking hat.
- **Drag & Drop:** Easily reorder the hats to structure your session flow.
- **Live Session View:** A fullscreen, distraction-free interface that changes color based on the current hat.
- **Built-in Timer:** Each hat has a countdown timer to keep the session on track.
- **Markdown Notes:** Take notes for each hat with support for Markdown formatting.
- **Session Summary:** Review all notes from the session, grouped by round and hat.
- **Export Functionality:** Export all notes, or just specific hats, to a `.txt` file.
- **Multi-language Support:** Available in English and Russian.

## Tech Stack

- **Framework:** React (with TypeScript)
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **State Management:** React Context API
- **Build Tool:** Vite

---

## Local Development

To run this project on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**
    You'll need [Node.js](https://nodejs.org/) (version 18 or newer) installed.
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    This will start a local server, usually at `http://localhost:5173`. The application will automatically reload when you make changes to the code.

---

## Deployment to GitHub Pages

This project is configured for easy deployment to GitHub Pages.

### Step 1: Update Configuration

1.  Open `vite.config.ts`.
2.  Change the `base` property from `'/six-thinking-hats-app/'` to match your repository name. For example, if your repository URL is `https://github.com/your-username/my-awesome-app`, you should set `base: '/my-awesome-app/'`.

### Step 2: Create a GitHub Repository

If you haven't already, create a new repository on GitHub and push your local code to it.

```bash
# Initialize git if you haven't already
git init
git add .
git commit -m "Initial commit"

# Add your remote repository and push
git remote add origin https://github.com/your-username/your-repo-name.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy

Run the deploy script from your project's root directory:

```bash
npm run deploy
```

This command will first build your application into a `dist` folder, and then the `gh-pages` package will push the contents of that folder to a special branch named `gh-pages` in your repository.

### Step 4: Configure GitHub Pages Settings

1.  Go to your repository on GitHub.
2.  Click on the **Settings** tab.
3.  In the left sidebar, click on **Pages**.
4.  Under "Build and deployment", for the **Source**, select **Deploy from a branch**.
5.  Set the branch to `gh-pages` and the folder to `/(root)`. Click **Save**.

After a few minutes, your site should be live at `https://your-username.github.io/your-repo-name/`.
