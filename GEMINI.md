# AI Instructions: Managing the Portfolio Hub

This document provides specialized guidance for AI agents (like Gemini) on how to maintain and extend this portfolio hub.

## Project Architecture
- **Tech Stack:** React, Vite, TypeScript, Tailwind CSS.
- **Data-Driven UI:** The portfolio projects are defined as data objects in `src/projects/data.ts`.
- **Shared Component:** `src/components/ProjectCard.tsx` handles all visual layout and the "expand-in-place" logic.

## Task: Adding a New Project Card

When asked to add a new project, follow these steps:

1. **Information Gathering:**
   - Ensure you have a title, short description, detailed paragraph, 3-4 challenges, and relevant tags (`Featured`, `Engineering`, `Career`, `Creative`).
   - Find a high-quality Unsplash image URL or ask the user for one.

2. **Update Data:**
   - Open `src/projects/data.ts`.
   - Add a new object to the `projects` array following the `ProjectProps & { id: string }` type definition.
   - Ensure the `id` is a unique kebab-case string.

3. **Validation:**
   - Verify that the tags match the `FilterType` union in `src/components/FilterBar.tsx`.
   - Ensure the image URL is valid and fits the high-impact visual style.

### Example Data Object
```typescript
{
  id: 'new-cool-project',
  title: 'Project Title',
  description: 'Short 1-sentence hook.',
  tags: ['Engineering', 'Featured'],
  imageUrl: 'https://images.unsplash.com/...',
  details: 'Deep dive into the project goals and implementation.',
  challenges: [
    'Challenge A: description...',
    'Challenge B: description...',
  ],
  link: 'https://optional-link.com'
}
```

## Styling Guidelines
- **Pop over Background:** The main site background is purposely basic (`gray-50` / `gray-900`).
- **Cards:** Cards should have vibrant images and bold typography to provide the "pop".
- **Typography:** Use `font-black` and `tracking-tighter` for main headings in `App.tsx` and `ProjectCard.tsx` to maintain the modern aesthetic.
