import { Card, CardContent } from "@/components/ui/card";

export default function HobbiesPage() {
  return (
    <main className="min-h-screen w-full bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10 text-center">
          My Hobbies
        </h1>

        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Here are the things I enjoy doing in my free time.  
          These hobbies help me relax, learn new skills, and stay motivated.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Hobby 1 */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Programming</h2>
              <p className="text-gray-600">
                I love building projects, learning new frameworks, 
                and improving my skills in web development.
              </p>
            </CardContent>
          </Card>

          {/* Hobby 2 */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Gaming</h2>
              <p className="text-gray-600">
                I enjoy playing online games like Mobile Legends Bang bang and other 
                fantasy or strategy games during my free time.
                I love to play instruments like Piano and Guitar.
                I also play sports like Chess.
              </p>
            </CardContent>
          </Card>

          {/* Hobby 3 */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Watching Tech Videos</h2>
              <p className="text-gray-600">
                I like watching coding tutorials, tech reviews, and developer 
                content to stay inspired and updated.
              </p>
            </CardContent>
          </Card>

        </div>
      </div>
    </main>
  );
}
