import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { OfficialLogo } from './OfficialLogo';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F6F0] px-6 text-center text-[#242424]">
          <OfficialLogo variant="dark" size="page" className="mb-5" />
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8C6E3B]">
            {HOTEL_INFO.name}
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium text-[#173D35]">
            Something Unexpected Occurred
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52524E]">
            Please refresh the page, or contact our front desk directly for room availability and
            stay enquiries.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="cursor-pointer rounded-sm bg-[#173D35] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
            >
              Reload Page
            </button>
            <a
              href={HOTEL_INFO.telephoneHref}
              className="inline-flex items-center gap-2 rounded-sm border border-[#C5A46D] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#173D35]"
            >
              <Phone className="h-4 w-4 text-[#8C6E3B]" aria-hidden="true" />
              <span>Call {HOTEL_INFO.telephoneDisplay}</span>
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
