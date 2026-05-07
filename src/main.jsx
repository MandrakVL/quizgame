import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { GlobalStyled } from './styles/GlobalStyled.jsx';
import { Container } from './components/layout/Container.jsx';
import Home from './pages/Home.jsx';
import { ThemeProvider } from 'styled-components';
import theme from './styles/Theme.jsx';
import Quiz from './pages/Quiz.jsx';
import QuizFinished from './pages/QuizFinished.jsx';
import QuizFailed from './pages/QuizFailed.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <ThemeProvider theme={theme}>
          
          <GlobalStyled/>

          <Container>

            <Home/>
            
          </Container>

        </ThemeProvider>
      </>
    ),
  },
  {
    path: "/quiz",
    element: (
      <>
          <ThemeProvider theme={theme}>
          
            <GlobalStyled/>

            <Container>

              <Quiz/>
              
            </Container>

        </ThemeProvider>
      </>
    ),
  },
  {
    path: "/quiz/finished",
    element: (
      <>
        <ThemeProvider theme={theme}>
          <GlobalStyled/>
          <Container>
            <QuizFinished/>
          </Container>
        </ThemeProvider>
      </>
    ),
  },
  {
    path: "/quiz/failed",
    element: (
      <>
        <ThemeProvider theme={theme}>
          <GlobalStyled/>
          <Container>
            <QuizFailed/>
          </Container>
        </ThemeProvider>
      </>
    ),
  }
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
