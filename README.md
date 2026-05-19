# 🚇 Subway Surf Web

A modern 3D endless runner game inspired by Subway Surfers, built using Next.js, React Three Fiber, Three.js, TypeScript, and Zustand.

This project recreates the fast-paced endless runner experience directly in the browser with smooth gameplay, dynamic environments, mobile support, particle effects, procedural generation, and optimized rendering.

---

# 🌟 Features

## 🎮 Gameplay
- Endless runner mechanics
- Smooth lane switching
- Jump and slide controls
- Increasing game difficulty over time
- Real-time score tracking
- Distance tracking system
- Game over and restart system

---

## 🌍 World & Environment
- Infinite procedural track generation
- Dynamic environment rendering
- Reusable world chunks
- Camera rig movement system
- Optimized world loading

---

## 🪙 Coins & Rewards
- Coin collection system
- Score multipliers
- Milestone notifications
- Reward progression mechanics

---

## ⚡ Power-Ups
- Speed boosts
- Temporary abilities
- Power-up duration system
- Power-up UI indicators

---

## 🚧 Obstacles
- Dynamic obstacle spawning
- Collision detection system
- Randomized obstacle patterns
- Difficulty scaling obstacle placement

---

## ✨ Visual Effects
- Particle systems
- Post-processing effects
- Smooth animations
- Modern UI overlays
- Responsive HUD

---

## 📱 Mobile Support
- Touch/swipe controls
- Responsive design
- Mobile gameplay optimization

---

# 🛠 Tech Stack

## Frontend
- Next.js 16
- React
- TypeScript

## 3D & Rendering
- Three.js
- React Three Fiber

## State Management
- Zustand

## Styling
- Tailwind CSS

---

# 📂 Project Structure

```bash
app/                     # Next.js App Router
components/
   game/                 # Core gameplay components
   ui/                   # UI screens and overlays
hooks/                   # Custom React hooks
lib/                     # Game utilities and logic
public/                  # Static assets
store/                   # Zustand global state
```

---

# 📦 Main Components

## 🎮 Game Components
- GameCanvas.tsx
- GameLoop.tsx
- PlayerCharacter.tsx
- CameraRig.tsx
- Environment.tsx
- WorldManager.tsx
- TrackChunk.tsx

## 🚧 Gameplay Systems
- CoinManager.tsx
- ObstacleManager.tsx
- PowerUpManager.tsx
- ParticleSystem.tsx

## 🖥 UI Components
- MainMenu.tsx
- HUD.tsx
- PauseMenu.tsx
- GameOverScreen.tsx
- PowerUpBar.tsx
- MobileControls.tsx
- MilestoneToast.tsx

---

# 🧠 Internal Systems

## ⚙️ Custom Hooks
- useGameState
- usePlayerInput
- useCollision
- useObjectPool

## 📚 Utility Systems
- Audio synthesizer
- Chunk templates
- Obstacle pattern generator
- Game constants
- Shared types
- Helper utilities

---

# 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/manish08k/subway-surf-web.git
```

Move into the project:

```bash
cd subway-surf-web
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Open in browser:

```bash
http://localhost:3000
```

---

# 🎮 Controls

## Desktop
| Action | Key |
|--------|-----|
| Move Left | A / ← |
| Move Right | D / → |
| Jump | W / ↑ |
| Slide | S / ↓ |

---

## Mobile
- Swipe left → Move left
- Swipe right → Move right
- Swipe up → Jump
- Swipe down → Slide

---

# ⚡ Performance Optimizations

- Object pooling system
- Chunk recycling
- Optimized rendering pipeline
- Efficient collision detection
- Reusable game assets

---

# 📸 Screenshots

Add gameplay screenshots here.

Example:
- Main menu
- Gameplay
- Power-up system
- Mobile controls

---

# 🌐 Deployment

## Deploy on Vercel

```bash
npm run build
```

Then deploy using:
- Vercel
- Netlify
- Render

---

# 🔮 Future Improvements

## Planned Features
- Multiplayer mode
- Online leaderboard
- Character customization
- Different maps/themes
- Shop system
- Save progress
- Sound/music settings
- Daily missions
- Advanced animations
- Enemy AI

---

# 🤝 Contributing

Contributions are welcome.

Steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to GitHub
5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

## Manish

- GitHub: https://github.com/manish08k

---

# ⭐ Support

If you like this project:
- Star the repository
- Fork the project
- Share it with others

---
