# **App Name**: ReelLife

## Core Features:

- User Authentication: Implement a Login/Signup page that lets the user to signup as a consumer or creator.
- Conditional UI: If user is consumer the reels screen appears and if the user is creator then the upload page appears, Reels page is not visible to creator and upload page is not visible to consumer.
- Navigation Bar: Design a UI that includes a left bar with buttons namely reels, upload, profile and sign out. These pages should appear like buttons on the left bar. Based on consumer or creator roles the UI should adjust
- Video Playback: Implement video playback in a reel format that loops videos and lets the user scrolls for different videos. Implement dummy videos for users.
- Video Upload: When the creator selects to upload a video, use the tool to automatically save the videos locally to NextJS public folder. The tool will need to remember the name of the video in a JSON file for profile management purposes. Ensure video resolution and type meet requirements for playback.
- Profile display: After uploading the video the user is redirected to its profile page where uploaded videos should be displayed.
- Sign out: Sign out should remove any persisted session data and route the user back to the landing page.

## Style Guidelines:

- Primary color: A vibrant blue (#29ABE2), inspired by the dynamic and engaging nature of short-form video content. This color conveys a sense of energy and modernity.
- Background color: A light, desaturated blue (#E5F6FD) provides a clean backdrop that allows the content to stand out without overwhelming the user.
- Accent color: Use a lively green (#90EE90) for interactive elements, such as like and comment icons, creating a sense of fun and engagement.
- Font pairing: Use 'Poppins' (sans-serif) for headlines and short text chunks. Use 'PT Sans' (sans-serif) for body text. 'Poppins' has a precise, contemporary, fashionable look that complements the fast-paced nature of the app. When longer text is needed, switch to 'PT Sans' to increase readability.
- Use modern, minimalist icons for navigation and interactions.
- Employ a clean, intuitive layout with a prominent video display and easily accessible controls.
- Incorporate subtle animations for transitions and user interactions to enhance engagement without distracting from the content.