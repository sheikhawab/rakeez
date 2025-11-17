"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import Link from "next/link";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: { label: string; href: string; sectionId?: string }[];
}

export const MobileMenu = ({ isOpen, onClose, navItems }: MobileMenuProps) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  // ✅ smooth scroll handler – ab dobara activate
  // const handleNavClick = (
  //   e: React.MouseEvent<HTMLAnchorElement>,
  //   href: string,
  //   sectionId?: string
  // ) => {
  //   // agar sectionId diya hua hai to scroll karenge
  //   if (sectionId) {
  //     e.preventDefault();
  //     onClose();

  //     const target = document.getElementById(sectionId);

  //     // agar section mila to smooth scroll
  //     if (target) {
  //       const headerOffset = 100;
  //       const elementPosition = target.getBoundingClientRect().top;
  //       const offsetPosition =
  //         elementPosition + window.pageYOffset - headerOffset;

  //       window.scrollTo({
  //         top: offsetPosition,
  //         behavior: "smooth",
  //       });
  //       return;
  //     }
  //     // agar section nahi mila to normal navigation
  //     // (e.g. dusre page ka link hai)
  //   }

  //   // yahan aane ka matlab normal route change
  //   onClose();
  //   // Link khud navigation handle karega, is liye preventDefault nahi kiya
  // };

  const menuVariants = {
    closed: {
      x: isRTL ? "-100%" : "100%",
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 40,
      },
    },
    open: {
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 40,
      },
    },
  };

  const itemVariants = {
    closed: { x: isRTL ? -50 : 50, opacity: 0 },
    open: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
      },
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            className={`fixed top-0 ${
              isRTL ? "left-0" : "right-0"
            } h-full w-80 bg-white shadow-2xl z-50 p-8`}
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="flex flex-col gap-6 mt-20">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  custom={index}
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                >
                  <Link
                    href={item.href}
                    // onClick={(e) =>
                    //   handleNavClick(e, item.href, item.sectionId)
                    // }
                    className="block text-2xl font-medium text-secondary-900 hover:text-primary-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};


// "use client";

// import React from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTranslation } from "react-i18next";
// import Link from "next/link";

// interface MobileMenuProps {
//   isOpen: boolean;
//   onClose: () => void;
//   navItems: { label: string; href: string; sectionId: string }[];
// }

// export const MobileMenu = ({ isOpen, onClose, navItems }: MobileMenuProps) => {
//   const { i18n } = useTranslation();
//   const isRTL = i18n.language === "ar";

//   // ✅ sirf smooth scroll, useLocation ki zaroorat nahi
//   const handleNavClick = (
//     e: React.MouseEvent<HTMLAnchorElement>,
//     href: string,
//     sectionId: string
//   ) => {
//     e.preventDefault();
//     onClose();

//     const target = document.getElementById(sectionId);

//     // agar section nahi mila to normal navigate kar do
//     if (!target) {
//       window.location.href = href;
//       return;
//     }

//     const headerOffset = 100;
//     const elementPosition = target.getBoundingClientRect().top;
//     const offsetPosition =
//       elementPosition + window.pageYOffset - headerOffset;

//     window.scrollTo({
//       top: offsetPosition,
//       behavior: "smooth",
//     });
//   };

//   const menuVariants = {
//     closed: {
//       x: isRTL ? "-100%" : "100%",
//       transition: {
//         type: "spring" as const,
//         stiffness: 400,
//         damping: 40,
//       },
//     },
//     open: {
//       x: 0,
//       transition: {
//         type: "spring" as const,
//         stiffness: 400,
//         damping: 40,
//       },
//     },
//   };

//   const itemVariants = {
//     closed: { x: isRTL ? -50 : 50, opacity: 0 },
//     open: (i: number) => ({
//       x: 0,
//       opacity: 1,
//       transition: {
//         delay: i * 0.1,
//       },
//     }),
//   };

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <>
//           {/* Backdrop */}
//           <motion.div
//             className="fixed inset-0 bg-black/50 z-40"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//           />

//           {/* Menu Panel */}
//           <motion.div
//             className={`fixed top-0 ${
//               isRTL ? "left-0" : "right-0"
//             } h-full w-80 bg-white shadow-2xl z-50 p-8`}
//             variants={menuVariants}
//             initial="closed"
//             animate="open"
//             exit="closed"
//           >
//             <div className="flex flex-col gap-6 mt-20">
//               {navItems.map((item, index) => (
//                 <motion.div
//                   key={item.href}
//                   custom={index}
//                   variants={itemVariants}
//                   initial="closed"
//                   animate="open"
//                 >
//                   <Link
//                     href={item.href}
//                     onClick={(e) =>
//                       handleNavClick(e, item.href, item.sectionId)
//                     }
//                     className="text-2xl font-medium text-secondary-900 hover:text-primary-500 transition-colors block"
//                   >
//                     {item.label}
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   );
// };
