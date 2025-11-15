# Aditya Khamkar - Portfolio Website

A modern, visually appealing software developer portfolio website built with React, TypeScript, Tailwind CSS, and Firebase.

## Features

- 🎨 Modern design with particles background effect
- 🌓 Dark mode toggle
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive design
- 🔥 Firebase-backed contact form
- 📸 Masonry gallery layout
- 💼 Project showcase with detailed modals
- 🎓 Education timeline
- 🏆 Certifications display
- 💻 Skills badges

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion
- **Particles**: react-tsparticles
- **Backend**: Firebase Firestore
- **Build Tool**: Vite
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 16+ and npm installed
- Firebase project set up

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd <project-name>
```

2. Install dependencies:
```bash
npm install
```

3. Set up Firebase:
   - Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Create a web app and copy the configuration
   
4. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

5. Fill in your Firebase credentials in `.env`:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

6. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:8080`

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Navigate to Firestore Database and click "Create database"
4. Start in production mode or test mode
5. The contact form will automatically create a `contacts` collection when first message is submitted

## Customization

### Replacing Placeholders

1. **Avatar/Bitmoji**: Replace the emoji in `src/components/Hero.tsx` (line 28) with an `<img>` tag pointing to your Bitmoji
2. **Gallery Images**: Update `src/components/Gallery.tsx` to use actual images instead of emoji placeholders
3. **Project Images**: Add real project screenshots in `src/components/Projects.tsx`

### Updating Content

All personal information, projects, education, skills, and certifications are defined as constants in their respective component files:

- Personal details: `src/components/Hero.tsx`
- Education: `src/components/Education.tsx`
- Skills: `src/components/Skills.tsx`
- Projects: `src/components/Projects.tsx`
- Certifications: `src/components/Certifications.tsx`

### Design System

The design system is defined in:
- `src/index.css` - CSS variables for colors
- `tailwind.config.ts` - Tailwind configuration and custom theme

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

You can deploy this site to various platforms:

- **Vercel**: Connect your GitHub repo and deploy
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **Firebase Hosting**: Use Firebase CLI to deploy

## Project Structure

```
src/
├── components/          # React components
│   ├── Hero.tsx        # Hero section with avatar
│   ├── About.tsx       # Career objective
│   ├── Education.tsx   # Education timeline
│   ├── Skills.tsx      # Technical and soft skills
│   ├── Projects.tsx    # Project showcase
│   ├── Certifications.tsx
│   ├── Gallery.tsx     # Masonry gallery
│   ├── Contact.tsx     # Contact form
│   ├── Footer.tsx
│   ├── ParticlesBackground.tsx
│   └── DarkModeToggle.tsx
├── lib/
│   └── firebase.ts     # Firebase configuration
├── pages/
│   └── Index.tsx       # Main page
└── index.css           # Global styles and design tokens
```

## Contact Form

Messages submitted through the contact form are stored in Firebase Firestore in the `contacts` collection with the following structure:

```javascript
{
  name: string,
  email: string,
  message: string,
  timestamp: Date
}
```

## License

MIT License - feel free to use this template for your own portfolio!

## Author

**Aditya Khamkar**
- Email: adityankhamkar66@gmail.com
- LinkedIn: [linkedin.com/in/aditya-khamkar](https://linkedin.com/in/aditya-khamkar)
- Location: Ahilyanagar
