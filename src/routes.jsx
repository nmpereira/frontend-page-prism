import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import EditProject from './pages/EditProject'
import AddInspiration from './pages/AddInspiration'
import Inspiration from './pages/Inspiration'
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'projects',
        element: <Projects />,
      },
      {
        path: 'projects/:id',
        element: <ProjectDetail />,
      },
      {
        path: '/projects/edit/:id',
        element: <EditProject />,
      },
      {
        path: '/projects/new-inspiration/:id',
        element: <AddInspiration />,
      },
      {
        path: `/projects/inspiration/:id`,
        element: <Inspiration />
      }
    ],
  },
])

export default router
