import { useEffect, useRef } from "react";

const useGoogleSignIn = (onSuccess, onError, buttonText = "sign_in_with") => {
  const googleSignInButton = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    // Prevent multiple initializations
    if (initialized.current) return;

    const initializeGoogleSignIn = () => {
      if (!window.google) {
        console.error("Google library not loaded");
        return;
      }

      try {
        window.google.accounts.id.initialize({
          client_id:
            "273184653835-q9jka3l4kpvbc0jkkitmrnrse84og8qk.apps.googleusercontent.com",
          callback: handleCredentialResponse,
          auto_select: false,
        });

        if (googleSignInButton.current) {
          window.google.accounts.id.renderButton(googleSignInButton.current, {
            type: "standard",
            shape: "rectangular",
            theme: "outline",
            text: buttonText, // Use the dynamic text parameter
            size: "large",
            width: "100%",
          });
        }

        initialized.current = true;
      } catch (error) {
        console.error("Error initializing Google Sign-In:", error);
        if (onError) {
          onError("Failed to initialize Google Sign-In");
        }
      }
    };

    const handleCredentialResponse = (response) => {
      if (onSuccess) {
        onSuccess(response.credential);
      }
    };

    // Check if script is already loaded
    if (window.google) {
      initializeGoogleSignIn();
    } else {
      // Load script if not already present
      if (
        !document.querySelector(
          'script[src="https://accounts.google.com/gsi/client"]'
        )
      ) {
        const script = document.createElement("script");
        script.src = "https://accounts.google.com/gsi/client";
        script.async = true;
        script.defer = true;
        script.onload = initializeGoogleSignIn;
        script.onerror = () => {
          if (onError) onError("Failed to load Google Sign-In script");
        };
        document.head.appendChild(script);
      }
    }
  }, [buttonText]); // Add buttonText as dependency

  return { googleSignInButton };
};

export default useGoogleSignIn;
