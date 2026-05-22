import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-black-50">
      
      {/* Header */}
      <header className="border-b bg-red">
        <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <h1 className="text-2xl font-bold">
            Shop Compare
          </h1>

          <Button>
            Login
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">

        <h2 className="text-5xl font-bold leading-tight">
          Compare Grocery Prices
          Across Multiple Apps
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          Save money by comparing Blinkit,
          Zepto, BigBasket and more in one place.
        </p>

        {/* Search Bar */}
        <div className="mt-10 flex items-center gap-2 rounded-2xl bg-white p-3 shadow-lg">

          <Search className="text-gray-500" />

          <Input
            placeholder="Search tomato, milk, atta..."
            className="border-0 shadow-none focus-visible:ring-0"
          />

          <Button>
            Compare
          </Button>

        </div>
      </section>

      {/* Popular Searches */}
      <section className="mx-auto max-w-6xl px-4 pb-16">

        <h3 className="mb-6 text-2xl font-semibold">
          Popular Searches
        </h3>

        <div className="grid gap-6 md:grid-cols-3">

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <h4 className="text-xl font-semibold">
                Tomato 1 KG
              </h4>

              <p className="mt-2 text-gray-600">
                Compare tomato prices instantly.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <h4 className="text-xl font-semibold">
                Milk 1L
              </h4>

              <p className="mt-2 text-gray-600">
                Find cheapest milk nearby.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-6">
              <h4 className="text-xl font-semibold">
                Onion 1 KG
              </h4>

              <p className="mt-2 text-gray-600">
                Compare onion prices quickly.
              </p>
            </CardContent>
          </Card>

        </div>
      </section>

    </main>
  );
}