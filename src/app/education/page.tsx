import { Card, CardContent } from "@/components/ui/card";

export default function EducationPage() {
  return (
    <main className="min-h-screen w-full bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10 text-center">
          My Education
        </h1>

        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          A quick overview of my academic background, schools attended,  
          and my current journey in the field of Computer Science.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* College */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-2">Naga College Foundation</h2>
              <p className="text-gray-600 mb-2">Bachelor of Science in Computer Science (BSCS)</p>
              <p className="text-gray-600 mb-2">2nd Year – BSCS 2A</p>
              <p className="text-gray-600">
                Currently learning programming, web development, data structures,  
                and exploring technologies that help me grow as a future developer.
              </p>
            </CardContent>
          </Card>

          {/* Senior High School */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Senior High School</h2>
              <p className="text-gray-600 mb-2">
                Science, Technology, Engineering, and Mathematics (STEM)
              </p>
              <p className="text-gray-600">
                Strengthened my foundation in math and science, preparing me  
                for the core subjects of Computer Science.
              </p>
            </CardContent>
          </Card>

          {/* Junior High School */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Junior High School</h2>
              <p className="text-gray-600">
                Completed basic education with interest in computers,  
                school activities, and technology-related subjects.
              </p>
            </CardContent>
          </Card>

          {/* Elementary */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Elementary School</h2>
              <p className="text-gray-600">
                The early years that shaped my curiosity, creativity,  
                and passion for learning new things.
              </p>
            </CardContent>
          </Card>

        </div>
      </div>
    </main>
  );
}
