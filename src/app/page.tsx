import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gray-50">
      {/* Hero Section */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12">
          
          {/* Left */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Hi, I'm <span className="text-blue-600">John Carlo Paluyo</span>
            </h1>

            <p className="text-gray-600 text-lg mb-6">
              Hi, I'm a Computer Science student who loves programming,
              creating web applications, and learning new technologies.
            </p>

            <Button className="flex items-center gap-2" asChild>
              <a href="/about">
                Learn More About Me <ArrowRight size={18} />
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
              <h2 className="text-xl font-semibold mb-2">Achievements</h2>
              <p className="text-gray-600 mb-4">
                Get to know my achievements and recognitions.
              </p>
              <Button variant="outline" asChild>
                <a href="/Achievements">View Page</a>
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
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Connect With Me
          </h2>

          <p className="text-white/90 mb-8 text-lg">
            Whether it's projects, collaboration, or questions — feel free to reach out.
          </p>

          <Button
            variant="secondary"
            className="font-semibold"
            asChild
          >
            <a href="/contact">Contact Me</a>
          </Button>

        </div>
      </section>
    </main>
  );
}
