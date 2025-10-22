# Local Job Connection Board - Setup Guide

## Project Overview

A production-quality single-page marketplace connecting local skilled workers (plumbers, tailors, electricians, etc.) with clients. Built with React, TypeScript, Tailwind CSS, and EmailJS.

## Features

- **Advanced Search & Filtering**: Search by job type, location, with debounced real-time results
- **Provider Listings**: Beautiful card-based layout with ratings, badges, and key information
- **Provider Details**: Comprehensive modal view with full profiles, galleries, and reviews
- **Contact Form**: EmailJS-powered contact form with validation and error handling
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Accessibility**: WCAG AA compliant with keyboard navigation and ARIA labels
- **Mock Data**: 15 diverse provider profiles with realistic data

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** with custom design system
- **shadcn/ui** component library
- **EmailJS** for contact form functionality
- **Lucide React** for icons

## Local Setup

### Prerequisites

- Node.js 18+ and npm
- EmailJS account (free tier available)

### Installation

1. **Clone and install dependencies**:
```bash
npm install
```

2. **Configure EmailJS**:

   a. Create account at [EmailJS](https://www.emailjs.com/)
   
   b. Create an Email Service:
      - Go to Email Services
      - Connect your email provider (Gmail, Outlook, etc.)
      - Note your Service ID

   c. Create an Email Template:
      - Go to Email Templates → Create New Template
      - Use these template variables:
        - `{{service_provider_name}}` - Provider's name
        - `{{provider_email}}` - Provider's email
        - `{{provider_job}}` - Provider's job types
        - `{{provider_id}}` - Provider's ID
        - `{{client_name}}` - Client's name
        - `{{client_email}}` - Client's email
        - `{{client_phone}}` - Client's phone
        - `{{message}}` - Client's message
      
      Example template:
      ```
      Subject: New inquiry from {{client_name}}
      
      Hello {{service_provider_name}},
      
      You have received a new inquiry through Local Job Connection Board.
      
      Client Details:
      Name: {{client_name}}
      Email: {{client_email}}
      Phone: {{client_phone}}
      
      Message:
      {{message}}
      
      Provider Details:
      Job Type: {{provider_job}}
      Provider ID: {{provider_id}}
      
      Please respond to the client directly at {{client_email}}.
      ```
      
      - Note your Template ID

   d. Get your User ID:
      - Go to Account → General
      - Copy your Public Key (User ID)

3. **Set environment variables**:

   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your EmailJS credentials:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_USER_ID=xxxxxxxxxxxxxxx
   ```

4. **Start development server**:
```bash
npm run dev
```

The app will be available at `http://localhost:8080`

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── SearchBar.tsx    # Search and location filters
│   ├── ProviderCard.tsx # Provider card component
│   ├── ProviderList.tsx # Grid layout for providers
│   ├── ProviderDetailModal.tsx # Full provider details
│   ├── ContactForm.tsx  # EmailJS contact form
│   └── RatingStars.tsx  # Star rating display
├── data/
│   └── mockProviders.ts # 15 sample provider profiles
├── hooks/
│   └── useDebounce.ts   # Debounce hook for search
├── types/
│   └── provider.ts      # TypeScript interfaces
├── pages/
│   └── Index.tsx        # Main page
└── index.css            # Design system & Tailwind config
```

## Mock Data

The app includes 15 diverse provider profiles in `src/data/mockProviders.ts`:
- Tailors, plumbers, electricians, carpenters, cleaners
- Gardeners, tutors, painters, hairdressers, mechanics
- Personal trainers, photographers, accountants, roofers, massage therapists

Each provider includes:
- Profile photo, name, job types
- Short and long descriptions
- Hourly rate or price range
- Location (city, postcode)
- Tags, rating, reviews
- Years of experience
- Verification status
- Availability
- Work gallery
- Contact information

To modify or add providers, edit `src/data/mockProviders.ts`.

## Design System

The app uses a custom design system defined in `src/index.css` and `tailwind.config.ts`:

**Colors:**
- Primary: Teal (trust, professionalism)
- Accent: Amber (warmth, approachability)
- Semantic tokens for all UI elements

**Features:**
- Custom shadows (subtle, card, hover)
- Gradient backgrounds
- Smooth transitions
- HSL color values for easy theming

## Testing the Contact Form

1. Ensure EmailJS is configured with valid credentials
2. Open the app and click on any provider
3. Fill out the contact form in the provider detail modal
4. Submit the form
5. Check the email inbox configured in EmailJS
6. Verify the email contains all template variables

**Note**: EmailJS free tier has a monthly limit. For production use, consider upgrading or implementing a backend solution.

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_USER_ID`

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

3. Set environment variables in Netlify:
   - Go to Site Settings → Environment Variables
   - Add the EmailJS credentials

### GitHub Pages

1. Update `vite.config.ts` to set the base path:
```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

2. Build and deploy:
```bash
npm run build
# Deploy the dist folder to GitHub Pages
```

## Security Considerations

### Current Implementation (Demo)
- EmailJS credentials in environment variables
- Client-side form submission
- Suitable for demo and small-scale use

### Production Recommendations
1. **Backend API**: Implement a server-side API to handle form submissions
2. **Rate Limiting**: Add rate limiting to prevent spam
3. **Input Sanitization**: Server-side validation and sanitization
4. **CAPTCHA**: Add reCAPTCHA to prevent bot submissions
5. **Authentication**: Consider adding user accounts for providers
6. **Database**: Replace mock data with a real database
7. **API Keys**: Store sensitive keys in server environment only

## Code Quality

### Linting
```bash
npm run lint
```

### TypeScript Check
```bash
npm run type-check
```

## Accessibility Features

- ✅ Semantic HTML elements
- ✅ ARIA labels and descriptions
- ✅ Keyboard navigation
- ✅ Focus management in modals
- ✅ Alt text for all images
- ✅ Color contrast meets WCAG AA
- ✅ Form validation with helpful errors

## Performance Optimizations

- Debounced search (300ms)
- Lazy loading for images (browser native)
- Efficient memoization with useMemo
- Optimized re-renders
- Tree-shaken icon imports
- Production build with Vite

## Future Enhancements

### High Priority
- [ ] Backend API for form submissions
- [ ] User authentication (provider accounts)
- [ ] Real database integration
- [ ] Advanced filtering (price range, availability)
- [ ] Sorting options (price, distance, rating)

### Medium Priority
- [ ] Map view with provider locations
- [ ] Booking/scheduling system
- [ ] Payment integration
- [ ] Review submission system
- [ ] Provider dashboard
- [ ] Image upload for providers

### Nice to Have
- [ ] Real-time availability
- [ ] In-app messaging
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Multi-language support

## Testing

The codebase is structured for easy testing:

### Recommended Test Coverage
- Search functionality and debouncing
- Provider filtering logic
- Contact form validation
- EmailJS integration (mocked)
- Keyboard navigation
- Modal focus trap

### Testing Stack Suggestions
- Jest for unit tests
- React Testing Library for component tests
- Cypress or Playwright for E2E tests
- axe-core for accessibility testing

## Support & Troubleshooting

### Common Issues

**EmailJS not sending emails**:
- Verify credentials in `.env.local`
- Check EmailJS dashboard for API limits
- Ensure email service is properly connected
- Check browser console for errors

**Search not working**:
- Clear browser cache
- Check console for JavaScript errors
- Verify mock data is loading

**Build errors**:
- Delete `node_modules` and run `npm install`
- Clear Vite cache: `rm -rf .vite`
- Check Node.js version (18+)

## License

This project is provided as-is for educational and demonstration purposes.

## Contact

For questions or support, please open an issue in the repository.
