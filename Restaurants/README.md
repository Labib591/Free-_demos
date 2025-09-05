# Bella Vista Restaurant Website

A modern, responsive restaurant website built with Next.js 15, Tailwind CSS, and shadcn/ui components.

## 🚀 Features

### Pages
- **Landing Page** - Hero section, about us, featured dishes, and testimonials
- **Menu Page** - Interactive menu with category filtering
- **Reservations Page** - Form with validation for table bookings
- **Contact Page** - Contact form and Google Maps integration

### Key Features
- ✅ **Responsive Design** - Works perfectly on desktop and mobile
- ✅ **Modern UI** - Built with shadcn/ui components and Tailwind CSS
- ✅ **Form Validation** - React Hook Form with Zod validation
- ✅ **SEO Optimized** - Proper metadata and semantic HTML
- ✅ **TypeScript** - Full type safety throughout the application
- ✅ **Image Optimization** - Next.js Image component with Unsplash images
- ✅ **Toast Notifications** - User feedback for form submissions

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Language**: TypeScript

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── contact/           # Contact page
│   ├── menu/              # Menu page
│   ├── reservations/      # Reservations page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── footer.tsx        # Footer component
│   ├── navigation.tsx    # Navigation component
│   └── ...               # Other page sections
├── lib/                  # Utility functions and data
│   ├── menu-data.ts      # Menu items data
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## 🎨 Design System

### Colors
- **Primary**: Red (#dc2626) - Restaurant theme
- **Secondary**: Black/Gray - Professional contrast
- **Background**: White/Gray-50 - Clean and modern

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, large sizes for impact
- **Body**: Clean, readable text

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Adding New Menu Items
Edit `lib/menu-data.ts` to add new dishes:

```typescript
{
  id: 14,
  name: "New Dish",
  description: "Description of the dish",
  price: "$25",
  image: "https://images.unsplash.com/...",
  category: "Main Course"
}
```

### Updating Restaurant Information
- **Contact Info**: Update `components/footer.tsx` and `app/contact/page.tsx`
- **Restaurant Name**: Update in `components/navigation.tsx` and `app/layout.tsx`
- **Images**: Replace Unsplash URLs with your own images

### Styling Changes
- **Colors**: Update CSS variables in `app/globals.css`
- **Components**: Modify shadcn/ui components in `components/ui/`
- **Layout**: Adjust Tailwind classes in component files

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📝 Form Handling

Currently, forms log data to the console. To implement actual form handling:

1. **Reservations**: Connect to a booking system or email service
2. **Contact**: Set up email notifications or CRM integration
3. **Menu Orders**: Integrate with a POS system or delivery platform

## 🖼️ Images

All images are sourced from Unsplash with proper attribution. For production:

1. Replace with your own high-quality images
2. Optimize images for web (WebP format recommended)
3. Add proper alt text for accessibility

## 🔍 SEO Features

- Meta titles and descriptions for all pages
- Semantic HTML structure
- Image alt attributes
- Proper heading hierarchy
- Fast loading times with Next.js optimization

## 🧪 Testing

To add testing to the project:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest jest-environment-jsdom
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or support, please contact:
- Email: info@bellavista.com
- Phone: (555) 123-4567

---

**Built with ❤️ using Next.js, Tailwind CSS, and shadcn/ui**
