# Best Friend Forever Website 🌸

A beautiful, heartfelt website to ask your friend to be your best friend forever!

## Features ✨

- **White Flowers Background**: Animated floating white flowers creating a dreamy atmosphere
- **Personalized Name Display**: Your friend's name displayed prominently in the center with beautiful gradient colors
- **Interactive Flower Giving**: Click the button to give a flower with a beautiful animation
- **Heartfelt Message**: A touching message asking them to be your best friend forever
- **Responsive Design**: Works beautifully on all devices
- **Smooth Animations**: Elegant animations throughout the experience

## Customization 🎨

Before sharing with your friend, update the following in `app/page.tsx`:

1. **Line 35**: Replace `[Your Friend's Name]` with your friend's actual name

```tsx
<h1 className="text-7xl md:text-9xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 drop-shadow-lg">
  Sarah  {/* Replace with your friend's name */}
</h1>
```

## How to Run 🚀

1. **Development Mode**:
   ```bash
   npm run dev
   ```
   Then open [http://localhost:3000](http://localhost:3000) in your browser

2. **Production Build**:
   ```bash
   npm run build
   npm start
   ```

## How It Works 💝

1. The page loads with your friend's name surrounded by floating white flowers
2. A "Give a Flower" button appears with a beautiful gradient
3. When clicked, a flower rises up with animation
4. After the animation, a heartfelt message appears asking them to be your best friend forever
5. The entire experience is filled with love, flowers, and beautiful animations

## Technologies Used 🛠️

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling and animations
- **React Hooks** - Interactive state management

## Deployment 🌐

You can deploy this website to:
- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect your git repository
- **GitHub Pages**: Build and deploy the static files

## Tips 💡

- Make sure to personalize the friend's name before sharing
- You can customize colors in the gradient by editing the Tailwind classes
- Add more flowers by increasing the array size in line 14
- Customize the message text to make it more personal

---

Made with 💕 for friendship!
