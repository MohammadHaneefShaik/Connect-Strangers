export const getStreamTheme = (theme) => {
  const darkThemes = [
    "dark",
    "night",
    "forest",
    "dracula",
    "luxury",
    "coffee",
    "dim",
    "sunset",
    "black",
    "lofi",
    "synthwave",
    "cyberpunk",
    "acid",
  ];

  return darkThemes.includes(theme)
    ? "str-chat__theme-dark"
    : "str-chat__theme-light";
};
