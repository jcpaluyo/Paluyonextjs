import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10 text-center">
          About Me
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">

          {/* Profile Image */}
          <div className="relative w-52 h-52 rounded-full overflow-hidden shadow-xl border-4 border-blue-500">
            <Image
              src="/my-photo.jpg"
              alt="My Photo"
              fill
              className="object-cover"
            />
          </div>

          {/* Info Section */}
          <div className="flex-1">
            <h2 className="text-2xl font-semibold mb-3">John Carlo Paluyo</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              I'm a 23-year-old Computer Science student from San Fernando,
              Camarines Sur. Currently, I’m studying BSCS 2A at Naga College
              Foundation. I’m passionate about programming, web development,
              and exploring technologies that help me grow as a future developer.
            </p>

            <p className="text-gray-700 leading-relaxed">
              I enjoy learning new skills, building useful projects, and 
              constantly improving myself. My goal is to become a skilled 
              software developer who creates meaningful and efficient applications.
            </p>
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Personal Details</h3>
              <p className="text-gray-600">
                Age: 23 <br />
                Birthday: January 3, 2002 <br />
                Address: San Fernando, Camarines Sur
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Education</h3>
              <p className="text-gray-600">
                Naga College Foundation <br />
                BSCS 2A — Computer Science <br />
                Passionate about coding and technology.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Goals</h3>
              <p className="text-gray-600">
                Become a full-stack developer, build real-world projects,  
                and continue learning modern tools and frameworks.
              </p>
            </CardContent>
          </Card>

        </div>

      </div>
    </main>
  );
}
