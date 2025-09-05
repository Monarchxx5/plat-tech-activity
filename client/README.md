# Task Manager Frontend

A modern, responsive task management application built with Next.js, React, and Tailwind CSS.

## Features

- **User Authentication**: Secure login with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Task Status**: Three status levels (pending, in-progress, completed)
- **Keyword Search**: Search tasks by title or description
- **Task Filtering**: Filter by status and priority
- **Task Sorting**: Sort by date, title, priority, status, or due date
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Updates**: Instant UI updates after task operations
- **Priority Levels**: High, medium, and low priority tasks
- **Due Dates**: Set and track task deadlines
- **Modern UI**: Clean, intuitive interface with Tailwind CSS

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on port 5000

## Installation

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## Environment Variables

Create a `.env.local` file in the client directory (optional):

```env
API_URL=http://localhost:5000/api
```

If not specified, the app will default to `http://localhost:5000/api`

## Project Structure

```
client/
├── components/
│   ├── Layout.js          # Main layout component
│   ├── TaskForm.js        # Task creation/editing form
│   ├── TaskItem.js        # Individual task display
│   └── TaskList.js        # Task list with filtering
├── contexts/
│   └── AuthContext.js     # Authentication context
├── lib/
│   └── api.js             # API integration functions
├── pages/
│   ├── _app.js            # App wrapper with providers
│   ├── index.js           # Home page (redirects)
│   ├── login.js           # Login page
│   └── dashboard.js       # Main dashboard
├── styles/
│   └── globals.css        # Global styles and Tailwind
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json           # Dependencies and scripts
```

## Usage

### Login
- Use the demo credentials:
  - Email: `user1@example.com`
  - Password: `password1`

### Task Management
- **Create Task**: Click "Add New Task" button
- **Edit Task**: Click the edit icon on any task
- **Delete Task**: Click the delete icon on any task
- **Toggle Status**: Click the status indicator to cycle through pending → in-progress → completed
- **Search Tasks**: Use the search bar to find tasks by title or description
- **Filter Tasks**: Use the filter dropdowns to filter by status and priority
- **Sort Tasks**: Use the sort dropdowns to change order

### Features
- **Task Status**: Three status levels with visual indicators
  - 🟡 Pending (yellow)
  - 🔵 In Progress (blue)
  - 🟢 Completed (green)
- **Priority Levels**: Set tasks as high, medium, or low priority
- **Due Dates**: Set deadlines for tasks with overdue indicators
- **Descriptions**: Add detailed descriptions to tasks
- **Keyword Search**: Real-time search through task titles and descriptions
- **Status Filtering**: Filter by pending, in-progress, or completed tasks
- **Priority Filtering**: Filter by priority level

## API Integration

The frontend integrates with the backend API through:

- **Authentication**: JWT token-based authentication
- **Task CRUD**: Full create, read, update, delete operations
- **Real-time Updates**: Immediate UI updates after API calls
- **Error Handling**: Comprehensive error handling and user feedback

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Technologies Used

- **Next.js 13**: React framework with SSR/SSG
- **React 18**: UI library with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests
- **Context API**: State management for authentication

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

Or deploy to platforms like Vercel, Netlify, or any Node.js hosting service.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
