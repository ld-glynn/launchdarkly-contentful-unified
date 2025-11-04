// ============================================================================
// 🚀 USE LAUNCHDARKLY VARIATION HOOK
// ============================================================================
// This hook connects to LaunchDarkly to get real-time flag variations.
// It's the core integration point that enables dynamic content delivery
// based on feature flag evaluation.
//
// The flag key comes from the Contentful metadata, and the variation
// determines which content to display from Contentful.
// ============================================================================

'use client';

import { useEffect, useState, useMemo, useRef } from "react";
import * as LDClient from "launchdarkly-js-client-sdk";

const CLIENT_SIDE_ID = process.env.NEXT_PUBLIC_LD_CLIENT_SIDE_ID || '';

export interface LDUser {
  key: string;
  name?: string;
  email?: string;
  custom?: Record<string, any>;
}

// Global client instance to persist across component mounts
let globalClient: LDClient.LDClient | null = null;
let globalClientUser: LDUser | null = null;

export function useLDVariation(flagKey: string, user: LDUser) {
  const [variation, setVariation] = useState<string | boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const flagKeyRef = useRef<string>(flagKey);
  const listenersRef = useRef<{ cleanup: () => void } | null>(null);

  // Memoize the user object to prevent unnecessary re-renders
  const memoizedUser = useMemo(() => user, [user.key, user.name, user.email]);

  // Update flagKeyRef when flagKey changes
  useEffect(() => {
    flagKeyRef.current = flagKey;
  }, [flagKey]);

  useEffect(() => {
    if (!flagKey || !memoizedUser?.key || !CLIENT_SIDE_ID) {
      setLoading(false);
      if (!CLIENT_SIDE_ID) {
        setError("LaunchDarkly client-side ID not configured");
      }
      return;
    }

    // Clean up old listeners
    if (listenersRef.current) {
      listenersRef.current.cleanup();
      listenersRef.current = null;
    }

    // Helper function to set up listeners
    const setupListeners = (client: LDClient.LDClient) => {
      const currentFlagKey = flagKeyRef.current;
      
      // Update variation when flag changes
      const updateVariation = () => {
        // Try to get variation - use false as default since we know it's a boolean flag
        const currentVariation = client.variation(currentFlagKey, false);
        setVariation(currentVariation);
        setLoading(false);
      };

      // Listen for changes to the specific flag
      const onSpecificChange = (newValue: any) => {
        setVariation(newValue);
      };

      // Listen for general changes
      const onGeneralChange = () => {
        const currentVariation = client.variation(currentFlagKey, false);
        setVariation(currentVariation);
      };

      // Set up listeners
      const specificEventName = `change:${currentFlagKey}`;
      client.on(specificEventName, onSpecificChange);
      client.on("change", onGeneralChange);

      // Store cleanup function
      listenersRef.current = {
        cleanup: () => {
          try {
            client.off(specificEventName, onSpecificChange);
            client.off("change", onGeneralChange);
          } catch (e) {
            // Silently fail cleanup - not critical
          }
        }
      };

      // Get initial variation
      updateVariation();
    };

    // Check if we need to create a new client or reuse existing one
    const userChanged = 
      !globalClientUser || 
      globalClientUser.key !== memoizedUser.key ||
      globalClientUser.name !== memoizedUser.name ||
      globalClientUser.email !== memoizedUser.email;

    if (!globalClient || userChanged) {
      setLoading(true);
      setError(null);

      // Close old client if user changed
      if (globalClient && userChanged) {
        globalClient.close();
        globalClient = null;
      }

      try {
        const client = LDClient.initialize(CLIENT_SIDE_ID, memoizedUser);
        globalClient = client;
        globalClientUser = { ...memoizedUser };

        client.on("ready", () => {
          // Wait a moment for any additional flags to load
          setTimeout(() => {
            setupListeners(client);
          }, 500);
        });
        
        // Listen for connection changes to detect when streaming reconnects
        client.on("update", () => {
          const currentVariation = client.variation(flagKeyRef.current, false);
          setVariation(currentVariation);
        });

        client.on("failed", (error: any) => {
          setError(`LaunchDarkly connection failed: ${error.message}`);
          setLoading(false);
        });

        // Check if client is already ready
        if (client.variation) {
          try {
            const testVariation = client.variation(flagKey, null);
            if (testVariation !== undefined) {
              setupListeners(client);
            }
          } catch (e) {
            // Client not ready yet, will be handled by "ready" event
          }
        }
      } catch (err) {
        setError(`Failed to initialize LaunchDarkly: ${err instanceof Error ? err.message : 'Unknown error'}`);
        setLoading(false);
      }
    } else {
      // Client already exists, just set up listeners and get current variation
      if (globalClient) {
        try {
          const testVariation = globalClient.variation(flagKey, null);
          if (testVariation !== undefined) {
            setupListeners(globalClient);
          } else {
            // Client not ready yet, wait for ready event
            globalClient.on("ready", () => {
              if (globalClient) {
                setupListeners(globalClient);
              }
            });
          }
        } catch (e) {
          // Client not ready yet, wait for ready event
          globalClient.on("ready", () => {
            if (globalClient) {
              setupListeners(globalClient);
            }
          });
        }
      }
    }

    return () => {
      // Clean up listeners when flag key changes or component unmounts
      if (listenersRef.current) {
        listenersRef.current.cleanup();
        listenersRef.current = null;
      }
    };
  }, [memoizedUser, flagKey]); // Re-run if user or flag key changes

  return { variation, loading, error };
}
