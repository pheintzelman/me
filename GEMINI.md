# AI Instructions: Managing the Portfolio Hub

This document provides specialized guidance for AI agents (like Gemini) on how to maintain and extend this portfolio hub.

## Project Architecture
- **Tech Stack:** React, Vite, TypeScript, Tailwind CSS, Framer Motion.
- **Component-Based UI:** Each project is its own standalone React component located in `src/projects/`.
- **Project Wrapper:** `src/components/Project.tsx` is the primary wrapper that handles both the card view and the modal view for a project.

## Task: Adding a New Project Card

When asked to add a new project, follow these steps:

1. **Information Gathering:**
   - Ensure you have a title, short description, and detailed content (JSX).
   - Gather relevant tags (`Featured`, `Engineering`, `Career`, `Creative`).
   - Find a high-quality Unsplash image URL or ask the user for one.

2. **Create the Project Component:**
   - Create a new file: `src/projects/ProjectName.tsx`.
   - Use the `<Project />` wrapper and pass in the metadata as props.
   - Put the deep-dive content (details, challenges, etc.) as children of the `<Project />` component.

3. **Register the Project:**
   - Open `src/components/PortfolioHub.tsx`.
   - Import your new component and render it inside the `.project-list` container, passing the `activeFilter` prop.

4. **Validation:**
   - Verify that the tags match the `FilterType` union in `src/components/FilterBar.tsx`.
   - Ensure the image URL is valid and fits the high-impact visual style.

### Example Project Component
```tsx
import Project from '../components/Project';
import { FilterType } from '../components/FilterBar';

export default function NewProject({ activeFilter }: { activeFilter: FilterType }) {
  return (
    <Project
      id="unique-id"
      activeFilter={activeFilter}
      title="Project Title"
      description="Short hook."
      tags={['Engineering']}
      imageUrl="https://images.unsplash.com/..."
    >
      <div className="grid md:grid-cols-2 gap-12">
         {/* Custom JSX Content */}
      </div>
    </Project>
  );
}
```

## Styling Guidelines
- **Pop over Background:** The main site background is purposely basic (`gray-50` / `gray-900`).
- **Cards:** Cards should have vibrant images and bold typography to provide the "pop".
- **Typography:** Use `font-black` and `tracking-tighter` for main headings to maintain the modern aesthetic.
