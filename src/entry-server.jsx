import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { ServerStyleSheet, ThemeProvider as StyledThemeProvider } from 'styled-components';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { darkTheme, GlobalStyles } from './themes';

export {
  getCanonicalUrl,
  getSeoForPath,
  getStructuredData,
  prerenderRoutes,
} from './data/seo';

export const render = (url) => {
  const sheet = new ServerStyleSheet();

  try {
    const html = renderToString(
      sheet.collectStyles(
        <StaticRouter location={url}>
          <ThemeProvider>
            <StyledThemeProvider theme={darkTheme}>
              <GlobalStyles />
              <App />
            </StyledThemeProvider>
          </ThemeProvider>
        </StaticRouter>
      )
    );

    return {
      html,
      styleTags: sheet.getStyleTags(),
    };
  } finally {
    sheet.seal();
  }
};
