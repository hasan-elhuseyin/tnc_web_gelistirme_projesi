import type { MetaFunction } from "@remix-run/node";
import { HomePage } from "../Pages/HomePage";

export const meta: MetaFunction = () => {
  return [
    { title: "Fitness Takip Uygulaması" },
    {
      name: "description",
      content: "Remix ve TypeScript ile hazırlanmış basit fitness CRUD projesi",
    },
  ];
};

export default function Index() {
  return <HomePage />;
}
