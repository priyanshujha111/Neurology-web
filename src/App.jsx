import { useEffect, useRef } from "react";
import { Navigate, Routes, Route, useLocation, useParams } from "react-router-dom";
import { isCourseListPath, pathFromLegacySlug, typeFromSlug } from "./data/siteLinks";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Breadcrumbs, { BreadcrumbProvider } from "./components/Breadcrumbs";
import NeurologyHome from "./pages/NeurologyHome";
import About from "./pages/About";
import Doctor from "./pages/Doctor";
import Course from "./pages/Course";
import CourseDetail from "./pages/CourseDetail";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Sitemap from "./pages/Sitemap";
import RefundPolicy from "./pages/RefundPolicy";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";

// New page = start at the top (e.g. after clicking a footer link or a "What we offer" card).
// Skipped for #hash links such as /courses/:slug#enroll, which scroll to their own section.
// Switching the Courses filter (/courses <-> /courses/fellowships etc.) stays on the same
// list, so it doesn't jump.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPath = useRef(pathname);
  useEffect(() => {
    const sameList = isCourseListPath(prevPath.current) && isCourseListPath(pathname);
    prevPath.current = pathname;
    if (!hash && !sameList) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// Everything under /courses. /courses and the course-type filters (/courses/fellowships,
// /courses/pg-diplomas, /courses/certificates) all render the Courses list from this one
// route, so switching tabs keeps the same page (and its search box) instead of remounting it.
// The old singular URLs (/courses/fellowship etc.) redirect to the plural ones.
// Any other /courses/:slug is a course detail page.
function CoursesRoutes() {
  const { search } = useLocation();
  const rest = (useParams()["*"] || "").replace(/\/+$/, "");
  const legacyPath = pathFromLegacySlug(rest);
  if (legacyPath) return <Navigate replace to={`${legacyPath}${search}`} />;
  if (!rest || typeFromSlug(rest)) return <Course />;
  return (
    <Routes>
      <Route path=":slug" element={<CourseDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BreadcrumbProvider>
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <ScrollToTop />
      <Navbar />
      {/* Every page except Home; the Navbar is sticky (in flow) on those pages, so nothing overlaps */}
      <Breadcrumbs />
      {/* flex-1 pushes the footer to the bottom on short pages */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<NeurologyHome />} />
          <Route path="/about" element={<About />} />
          <Route path="/doctor" element={<Doctor />} />
          <Route path="/courses/*" element={<CoursesRoutes />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
    </BreadcrumbProvider>
  );
}
