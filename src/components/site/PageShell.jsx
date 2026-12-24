import Nav from "./Nav";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import ScrollDepth from "./ScrollDepth";

export default function PageShell({ children }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900">Skip to content</a>
      <Nav />
      <main id="main" className="pb-[76px] lg:pb-0">{children}</main>
      <Footer />
      <MobileBar />
      <ScrollDepth />
    </>
  );
}
