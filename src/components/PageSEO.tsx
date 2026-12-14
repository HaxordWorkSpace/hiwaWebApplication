import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_ORIGIN = "https://hiwaevents.in";

interface PageSEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

const PageSEO = ({ title, description, canonicalPath }: PageSEOProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    const path = canonicalPath ?? pathname;
    const canonicalUrl = `${SITE_ORIGIN}${path === "/" ? "/" : path}`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute("content", description);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute("content", canonicalUrl);
    }
  }, [title, description, canonicalPath, pathname]);

  return null;
};

export default PageSEO;
