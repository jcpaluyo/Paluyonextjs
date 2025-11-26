import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gray-50">
      {/* Hero Section */}
      <section className="w-full py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12">
          
          {/* Left */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Hi, I'm <span className="text-blue-600">John Carlo Paluyo</span>
            </h1>


            <Button className="flex items-center gap-2" asChild>
              <a href="/contact">
                Want to get in touch? <ArrowRight size={18} />
              </a>
            </Button>
          </div>

          {/* Right */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-xl border-4 border-blue-500">
              <Image
                src="/my-photo.jpg"
                alt="My Photo"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Cards */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-8">

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">About Me</h2>
               <p className="text-gray-600 mb-4"> More about me...
              </p>
              <Button variant="outline" asChild>
                <a href="/about">View Page</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Education</h2>
              <p className="text-gray-600 mb-4">
                My academic journey and achievements.
              </p>
              <Button variant="outline" asChild>
                <a href="/education">View Page</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Hobbies</h2>
              <p className="text-gray-600 mb-4">
                Things I love doing in my free time.
              </p>
              <Button variant="outline" asChild>
                <a href="/hobbies">View Page</a>
              </Button>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Contact Section */}
     
    </main>
  );
}
