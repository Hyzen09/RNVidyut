import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";

export function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col items-center mb-12 text-center">
        <div className="bg-[#1a1a2e] p-4 rounded-full mb-6">
          <Info className="h-10 w-10 text-[#00fff5]" />
        </div>
        <h1 className="text-4xl font-extrabold text-[#1a1a2e] mb-4">About This Deployment</h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Discover why static architectures are revolutionizing modern web delivery.
        </p>
      </div>

      <Card className="border-none shadow-xl bg-white/90 backdrop-blur-sm overflow-hidden">
        <div className="h-2 w-full bg-gradient-to-r from-[#1a1a2e] to-[#00fff5]"></div>
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl text-[#1a1a2e]">Static Architectures</CardTitle>
        </CardHeader>
        <CardContent className="text-lg text-gray-700 leading-relaxed space-y-6">
          <p>
            Static architectures are fantastic because they require no complex backend maintenance to stay live. Netlify and modern hosting platforms handle high-traffic spikes effortlessly.
          </p>
          <p>
            By leveraging edge networks and CDN caching, these pages are pre-built files compiled and distributed globally, ensuring maximum performance instead of processing template paths dynamically per request.
          </p>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 mt-8">
            <h3 className="font-bold text-[#1a1a2e] mb-2">Key Benefits:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Blazing fast load times</li>
              <li>Enhanced security profile</li>
              <li>Effortless scalability</li>
              <li>Lower hosting costs</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
