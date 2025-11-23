import { useWindowDimensions } from "react-native";

export type Breakpoint = "mobile" | "tablet" | "desktop";

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  let breakpoint: Breakpoint = "mobile";
  if (width >= 1024) {
    breakpoint = "desktop";
  } else if (width >= 600) {
    breakpoint = "tablet";
  }

  return {
    width,
    height,
    breakpoint,
    isMobile: breakpoint === "mobile",
    isTablet: breakpoint === "tablet",
    isDesktop: breakpoint === "desktop",
  };
}
