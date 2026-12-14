import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import PageSEO from "@/components/PageSEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.warn("404: Non-existent route visited:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-[100svh] bg-surface-soft text-ink-900 flex items-center justify-center p-6">
      <PageSEO
        title="Page Not Found | Hiwa – Manpower Solutions"
        description="The requested page could not be found."
      />
      <div className="surface-card max-w-md w-full p-8 text-center space-y-5">
        <div className="flex justify-center">
          <BrandMark size="lg" variant="light" />
        </div>
        <div>
          <p className="font-display text-6xl font-semibold text-teal-600 mb-2">404</p>
          <h1 className="font-display text-2xl font-semibold text-ink-900 mb-2">
            Page Not Found
          </h1>
          <p className="text-base text-ink-700">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
        <Link to="/" className="btn-primary w-full">
          <ArrowLeft size={17} />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
