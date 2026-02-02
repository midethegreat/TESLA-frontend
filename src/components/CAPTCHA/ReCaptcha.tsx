import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    grecaptcha: any;
  }
}

interface RecaptchaProps {
  onVerify: (token: string) => void;
  onError?: () => void;
}

export const ReCaptcha = ({ onVerify, onError }: RecaptchaProps) => {
  const scriptRef = useRef<boolean>(false);

  useEffect(() => {
    // Load reCAPTCHA script only once
    if (scriptRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      scriptRef.current = true;
      executeRecaptcha();
    };
    script.onerror = () => {
      console.error('Failed to load reCAPTCHA');
      onError?.();
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup: remove script on unmount if needed
      // Note: We keep the script loaded to avoid re-loading
    };
  }, [onError]);

  const executeRecaptcha = () => {
    if (window.grecaptcha) {
      window.grecaptcha.ready(() => {
        window.grecaptcha
          .execute('6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI', {
            action: 'submit',
          })
          .then((token: string) => {
            onVerify(token);
          })
          .catch((error: any) => {
            console.error('reCAPTCHA error:', error);
            onError?.();
          });
      });
    }
  };

  // This component doesn't render anything visible (reCAPTCHA v3 is invisible)
  return null;
};
