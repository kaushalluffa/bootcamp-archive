declare module "@mui/material/styles" {
  interface Theme {
    messenger: {
      primary: string;
      night: string;
      afWhite: string;
      midNightGreen: string;
      caribbeanCurrent: string;
      npBlue: string;
      columbiaBlue: string;
      orangeWeb: string;
      violet: string;
      vanilla: string;
      celadon: string;
      mintGreen: string;
      lightBlue:string
    };
  }
  interface ThemeOptions {
    messenger?: {
      primary?: string;
      night?: string;
      afWhite?: string;
      midNightGreen?: string;
      caribbeanCurrent?: string;
      npBlue?: string;
      columbiaBlue?: string;
      orangeWeb?: string;
      violet?: string;
      vanilla?: string;
      celadon?: string;
      mintGreen?: string;
      lightBlue?:string
    };
  }
}

export const theme = (mode: ThemeVariantsProps) => {
  return createTheme({
    palette: {
      mode,
      ...(mode === "light" ? lightModePalette : darkModePalette),
    },
    typography,
    spacing,
    breakpoints,
    transitions,
    components,
  });
};
