import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { ProtectedRoute } from '../components/ProtectedRoute';
import Landing from '../pages/Landing';
import GitHubConnect from '../pages/GitHubConnect';
import ProjectsDashboard from '../pages/ProjectsDashboard';
import ProjectSelection from '../pages/ProjectSelection';
import PersonalInfo from '../pages/PersonalInfo';
import AboutMe from '../pages/AboutMe';
import Experience from '../pages/Experience';
import BuilderProjects from '../pages/BuilderProjects';
import Skills from '../pages/Skills';
import Contact from '../pages/Contact';
import LivePreview from '../pages/LivePreview';
import AiSuggestion from '../pages/AiSuggestion';
import ExportPublish from '../pages/ExportPublish';
import Success from '../pages/Success';
import PublicPortfolio from '../pages/PublicPortfolio';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/connect', element: <GitHubConnect /> },
  { path: '/p/:slug', element: <PublicPortfolio /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/dashboard', element: <ProjectsDashboard /> },
          { path: '/projects/select', element: <ProjectSelection /> },
          { path: '/builder/personal-info', element: <PersonalInfo /> },
          { path: '/builder/about-me', element: <AboutMe /> },
          { path: '/builder/experience', element: <Experience /> },
          { path: '/builder/projects', element: <BuilderProjects /> },
          { path: '/builder/skills', element: <Skills /> },
          { path: '/builder/contact', element: <Contact /> },
          { path: '/preview', element: <LivePreview /> },
          { path: '/ai-suggestion', element: <AiSuggestion /> },
          { path: '/publish', element: <ExportPublish /> },
          { path: '/success', element: <Success /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFound /> },
]);
