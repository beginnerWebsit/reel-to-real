import { Outlet } from "react-router";
import Header from "./header/Header";

const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-surface-default text-primary">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
