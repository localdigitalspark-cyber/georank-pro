/**
 * GeoRank Pro - App Entry Point & Client Router
 * Path: /src/App.tsx
 */

import React, { useState, useEffect } from 'react';
import DashboardPage from './app/page.tsx';
import { ReportPage } from './app/reports/[scanId]/page.tsx';
import { PreviewPage } from './app/preview/[businessSlug]/page.tsx';
import { PublicPitchPage } from './app/pitch/[pitchId]/page.tsx';
import { BrandingProvider } from './lib/context/BrandingContext.tsx';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Determine if URL is a public report route: /reports, /reports/, /reports/:scanId
  const isReportRoute =
    currentPath === '/reports' ||
    currentPath.startsWith('/reports/') ||
    currentPath.startsWith('/reports?');
  const scanId = isReportRoute
    ? currentPath.replace(/^\/reports\/?/, '').split('?')[0].replace(/\/$/, '') || 'latest'
    : '';

  // Determine if URL is a preview route: /preview/:businessSlug
  const isPreviewRoute =
    currentPath === '/preview' ||
    currentPath.startsWith('/preview/') ||
    currentPath.startsWith('/preview?');
  const businessSlug = isPreviewRoute
    ? currentPath.replace(/^\/preview\/?/, '').split('?')[0].replace(/\/$/, '') || 'demo'
    : '';

  // Determine if URL is a public pitch pack route: /pitch, /pitch/:pitchId
  const isPitchRoute =
    currentPath === '/pitch' ||
    currentPath.startsWith('/pitch/') ||
    currentPath.startsWith('/pitch?');
  const pitchId = isPitchRoute
    ? currentPath.replace(/^\/pitch\/?/, '').split('?')[0].replace(/\/$/, '') || 'latest'
    : '';

  return (
    <BrandingProvider>
      <div className="w-full max-w-full overflow-x-hidden min-h-screen bg-slate-50 text-slate-800">
        {isReportRoute ? (
          <ReportPage
            scanId={scanId}
            onBackToDashboard={() => {
              window.history.pushState({}, '', '/');
              setCurrentPath('/');
            }}
          />
        ) : isPreviewRoute ? (
          <PreviewPage
            businessSlug={businessSlug}
            onBackToDashboard={() => {
              window.history.pushState({}, '', '/');
              setCurrentPath('/');
            }}
          />
        ) : isPitchRoute ? (
          <PublicPitchPage
            pitchId={pitchId}
            onBackToDashboard={() => {
              window.history.pushState({}, '', '/');
              setCurrentPath('/');
            }}
          />
        ) : (
          <DashboardPage />
        )}
      </div>
    </BrandingProvider>
  );
}
