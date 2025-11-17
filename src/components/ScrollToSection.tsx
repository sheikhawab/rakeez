// import { useEffect, useRef } from "react";
// import { useLocation } from "react-router-dom";

// interface ScrollToSectionProps {
//   sectionId: string;
// }

// /**
//  * Component that scrolls to a section when the route matches.
//  * Used for pseudo-routing in the single-page application.
//  * Handles both direct URL access and route changes.
//  */
// export const ScrollToSection = ({ sectionId }: ScrollToSectionProps) => {
//   const location = useLocation();
//   const hasScrolledRef = useRef(false);

//   useEffect(() => {
//     // Reset scroll flag when location changes
//     hasScrolledRef.current = false;

//     // Only scroll if the current pathname matches the section route
//     const pathname = location.pathname;
//     const expectedRoute = `/${sectionId}`;
//     const isRootAndHome = pathname === "/" && sectionId === "home";
//     const isMatchingRoute = pathname === expectedRoute;

//     if (isMatchingRoute || isRootAndHome) {
//       // Function to attempt scrolling
//       const scrollToSection = (attempts = 0) => {
//         const element = document.getElementById(sectionId);

//         if (element) {
//           // Calculate offset for fixed header
//           const headerOffset = 100;
//           const elementPosition = element.getBoundingClientRect().top;
//           const offsetPosition =
//             elementPosition + window.pageYOffset - headerOffset;

//           window.scrollTo({
//             top: offsetPosition,
//             behavior: "smooth",
//           });

//           hasScrolledRef.current = true;
//         } else if (attempts < 10 && !hasScrolledRef.current) {
//           // Retry if element not found (may be lazy loading)
//           // Try up to 10 times with increasing delays
//           setTimeout(() => scrollToSection(attempts + 1), 100 * (attempts + 1));
//         }
//       };

//       // Initial scroll attempt with delay to ensure DOM is ready
//       const timeoutId = setTimeout(() => {
//         scrollToSection();
//       }, 150);

//       return () => clearTimeout(timeoutId);
//     }
//   }, [location.pathname, sectionId]);

//   // This component doesn't render anything
//   return null;
// };
