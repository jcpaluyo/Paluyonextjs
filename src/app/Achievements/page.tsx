import { Card, CardContent } from "@/components/ui/card";

export default function AchievementsPage() {
  return (
    <main className="min-h-screen w-full bg-gray-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10 text-center">
          My Achievements
        </h1>

        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          A collection of milestones, accomplishments, and memorable moments 
          that highlight my growth, dedication, and passion for learning.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Achievement 1 */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-2">1st Place in Jazz Chant</h2>
              <p className="text-gray-600">
                Achieved 1st place in the Jazz Chant competition in 2013.
              </p>
            </CardContent>
          </Card>

          {/* Achievement 2 */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">3rd Place in Chess Competition</h2>
              <p className="text-gray-600">
                Earned 3rd place in the District Chess Competition in 2017.
              </p>
            </CardContent>
          </Card>

          {/* Achievement 3 */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">1st Place in Rubik's Cube Competition</h2>
              <p className="text-gray-600">
                Won 1st place in the school Rubik's Cube competition in 2017.
              </p>
            </CardContent>
          </Card>

          {/* Achievement 4 */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">14th Place – Battle of the Wise</h2>
              <p className="text-gray-600">
                Competed in the Provincial “Battle of the Wise” and placed 14th in 2018.
              </p>
            </CardContent>
          </Card>

          {/* Achievement 5 */}
          <Card className="shadow-lg hover:shadow-xl transition md:col-span-2">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Full-Time Missionary</h2>
              <p className="text-gray-600">
                Served as a full-time missionary of The Church of Jesus Christ of Latter-day Saints 
                from 2021 to 2023.
              </p>
            </CardContent>
          </Card>

        </div>
      </div>
    </main>
  );
}

