import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-6 text-center">
          Contact Me
        </h1>

        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12 text-lg">
          If you want to reach out for projects, collaborations, questions, or  
          just to say hello — feel free to contact me using the information below.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Email */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Email</h2>
              <p className="text-gray-600 mb-4">Feel free to send me a message anytime.</p>
              <Button asChild>
                <a href="mailto:johncarlopaluyo5121@gmail.com">Send Email</a>
              </Button>
            </CardContent>
          </Card>

          {/* Facebook */}
          <Card className="shadow-lg hover:shadow-xl transition">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">Facebook</h2>
              <p className="text-gray-600 mb-4">You can also reach me on Facebook Messenger.</p>
              <Button variant="outline" asChild>
                <a 
                  href="https://www.facebook.com/john.carlo.paluyo.2025" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Visit Facebook
                </a>
              </Button>
            </CardContent>
          </Card>

        </div>

        {/* Message Section */}
        <div className="mt-16">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-4">Send Me a Message</h2>
              <p className="text-gray-600 mb-6">
                You can message me on any platform or send a direct email.  
                I try my best to respond as soon as possible.
              </p>

              <Button size="lg" asChild>
                <a href="mailto:johncarlopaluyo5121@gmail.com">Email Me Directly</a>
              </Button>
            </CardContent>
          </Card>
        </div>

      </div>
    </main>
  );
}
