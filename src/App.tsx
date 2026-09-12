import { AppInfo } from "./pages/AppInfo";

// Same page shell as the league site's <main>, minus the header, footer and nav.
export default function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-app text-app">
      <main className="mx-auto w-full max-w-screen-2xl flex-1 px-2 pb-8 pt-4 sm:px-5">
        <AppInfo />
      </main>
    </div>
  );
}
