import { DrawerDemo } from "@/component/Drawer";
import { NavigationMenuDemo } from "@/component/Navbar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Next.js Template for Startup and SaaS",
  description: "This is Home for Startup Nextjs Template",
};

export default function Home() {
  return (
    <>
      <h1 className="my-6 text-center text-2xl font-semibold">Hello World</h1>
      <div className="flex items-center justify-center px-4 py-4">
        <NavigationMenuDemo />
      </div>
      <div className="mt-6 flex justify-center">
        <DrawerDemo />
      </div>
    </>
  );
}
