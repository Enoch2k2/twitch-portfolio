import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store'
import App from './App.jsx'
import { createTheme } from '@mui/material/styles';
import { ThemeProvider } from '@mui/material/styles';


const theme = createTheme({
  palette: {
    mode: 'dark', // Enables dark mode
    background: {
      default: '#000000', // Black background
    },
    text: {
      primary: '#FFFFFF', // White font
    },
  },
  typography: {
    allVariants: {
      color: '#FFFFFF', // Ensures all typography variants use white text
    },
  },
});

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </Provider>,

)
