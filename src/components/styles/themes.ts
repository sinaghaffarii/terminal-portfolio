import { DefaultTheme } from "styled-components";

export type Themes = {
  [key: string]: DefaultTheme;
};

const theme: Themes = {
  dark: {
    id: "T_001",
    name: "dark",
    colors: {
      body: "#1D2A35",
      scrollHandle: "#19252E",
      scrollHandleHover: "#162028",
      primary: "#05CE91",
      secondary: "#FF9D00",
      text: {
        100: "#cbd5e1",
        200: "#B2BDCC",
        300: "#64748b",
      },
    },
  },
  light: {
    id: "T_002",
    name: "light",
    colors: {
      body: "#EFF3F3",
      scrollHandle: "#C1C1C1",
      scrollHandleHover: "#AAAAAA",
      primary: "#027474",
      secondary: "#FF9D00",
      text: {
        100: "#334155",
        200: "#475569",
        300: "#64748b",
      },
    },
  },
  blueMatrix: {
    id: "T_003",
    name: "blue-matrix",
    colors: {
      body: "#101116",
      scrollHandle: "#424242",
      scrollHandleHover: "#616161",
      primary: "#00ff9c",
      secondary: "#60fdff",
      text: {
        100: "#ffffff",
        200: "#c7c7c7",
        300: "#76ff9f",
      },
    },
  },
  espresso: {
    id: "T_004",
    name: "espresso",
    colors: {
      body: "#323232",
      scrollHandle: "#5b5b5b",
      scrollHandleHover: "#393939",
      primary: "#E1E48B",
      secondary: "#A5C260",
      text: {
        100: "#F7F7F7",
        200: "#EEEEEE",
        300: "#5b5b5b",
      },
    },
  },
  greenGoblin: {
    id: "T_005",
    name: "green-goblin",
    colors: {
      body: "#000000",
      scrollHandle: "#2E2E2E",
      scrollHandleHover: "#414141",
      primary: "#E5E500",
      secondary: "#04A500",
      text: {
        100: "#01FF00",
        200: "#04A5B2",
        300: "#E50101",
      },
    },
  },
  ubuntu: {
    id: "T_006",
    name: "ubuntu",
    colors: {
      body: "#2D0922",
      scrollHandle: "#F47845",
      scrollHandleHover: "#E65F31",
      primary: "#80D932",
      secondary: "#80D932",
      text: {
        100: "#FFFFFF",
        200: "#E1E9CC",
        300: "#CDCDCD",
      },
    },
  },
  cyberpunk: {
    id: "T_007",
    name: "cyberpunk",
    colors: {
      body: "#0D0221",
      scrollHandle: "#1F0731",
      scrollHandleHover: "#320C52",
      primary: "#FF00FF",
      secondary: "#00FFF0",
      text: {
        100: "#E0E0E0",
        200: "#B8B8B8",
        300: "#6B6B6B",
      },
    },
  },
  terminalGreen: {
    id: "T_008",
    name: "terminal-green",
    colors: {
      body: "#0C0C0C",
      scrollHandle: "#1E1E1E",
      scrollHandleHover: "#2C2C2C",
      primary: "#00FF66",
      secondary: "#33FF99",
      text: {
        100: "#00FF66",
        200: "#33FF99",
        300: "#CCCCCC",
      },
    },
  },
  matrixRain: {
    id: "T_009",
    name: "matrix-rain",
    colors: {
      body: "#010A01",
      scrollHandle: "#003300",
      scrollHandleHover: "#005500",
      primary: "#00FF41",
      secondary: "#007F0E",
      text: {
        100: "#00FF41",
        200: "#4AF626",
        300: "#AAAAAA",
      },
    },
  },
  midnightCode: {
    id: "T_010",
    name: "midnight-code",
    colors: {
      body: "#0E141B",
      scrollHandle: "#1C2430",
      scrollHandleHover: "#2A3545",
      primary: "#4FC3F7",
      secondary: "#81D4FA",
      text: {
        100: "#E3F2FD",
        200: "#B0BEC5",
        300: "#78909C",
      },
    },
  },
};

export default theme;
