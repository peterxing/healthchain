import { createRoot } from "react-dom/client";
import { PrivyProvider } from "@privy-io/react-auth";
import { WagmiProvider } from "wagmi";
import App from "./App.tsx";
import "./index.css";
import { PRIVY_APP_ID } from "./lib/privy";
import { wagmiConfig } from "./lib/wagmi";

const clearStaleServiceWorkers = async () => {
  if (!("serviceWorker" in navigator)) return;

  try {
    const hadController = Boolean(navigator.serviceWorker.controller);
    const registrations = await navigator.serviceWorker.getRegistrations();

    await Promise.all(registrations.map((registration) => registration.unregister()));

    if ("caches" in window) {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith("healthchain"))
          .map((cacheName) => caches.delete(cacheName)),
      );
    }

    if (hadController && !sessionStorage.getItem("healthchain-sw-cleared")) {
      sessionStorage.setItem("healthchain-sw-cleared", "true");
      window.location.reload();
    }
  } catch (error) {
    console.warn("Unable to clear stale service worker cache", error);
  }
};

window.addEventListener("load", () => {
  void clearStaleServiceWorkers();
});

const appContent = (
  <WagmiProvider config={wagmiConfig}>
    <App />
  </WagmiProvider>
);

const rootContent = PRIVY_APP_ID ? (
  <PrivyProvider
    appId={PRIVY_APP_ID}
    config={{
      loginMethods: ["email"],
      appearance: {
        theme: "light",
        accentColor: "#2B5BFF",
        logo: "https://res.cloudinary.com/dv0tt80vn/image/upload/v1777378722/healthchain_logo_zbduxy_39c11e.png",
      },
      embeddedWallets: {
        ethereum: { createOnLogin: "users-without-wallets" },
      },
    }}
  >
    {appContent}
  </PrivyProvider>
) : (
  appContent
);

createRoot(document.getElementById("root")!).render(rootContent);