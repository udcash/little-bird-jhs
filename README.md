# The Little Bird Junior High School

Vite + React + TypeScript + Tailwind CSS v4 + framer-motion.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
```

- **All copy & content:** `src/data/schoolData.ts` (programs, schedule, testimonials, FAQ, phone/WhatsApp, address, Lottie paths, gallery images).
- **Lottie files:** `public/animations/` — see the README there for file names.
- **Your photos:** put them in `public/images/` and point the `gallery` entries at `/images/your-photo.jpg`.
- **Form submissions:** `src/components/BookTour.tsx` → the `TODO` in `onSubmit` is where to post to your backend, Google Form or email service.
