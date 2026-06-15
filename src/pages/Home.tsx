import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Home() {
  return (
    <div className="animate-in fade-in duration-700">
      <div className="relative overflow-hidden bg-[#1a1a2e] text-white py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10 text-center">
          <div className="mx-auto max-w-2xl">
            <Zap className="h-16 w-16 text-[#00fff5] mx-auto mb-6 animate-pulse" />
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-white mb-6">
              Welcome to RNVidyut
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              The premier electrical services provider. Everything you are seeing right now is served through edge networks, ensuring top-tier performance and reliability across all your devices.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" className="bg-[#00fff5] text-[#1a1a2e] hover:bg-teal-400 font-semibold shadow-lg hover:shadow-teal-400/50 transition-all duration-300 hover:-translate-y-1">
                Get Started
              </Button>
              <Button variant="outline" size="lg" className="text-[#00fff5] border-[#00fff5] hover:bg-[#00fff5]/10 hover:text-white transition-all duration-300">
                Learn more <span aria-hidden="true">→</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="border-none shadow-md hover:shadow-xl transition-shadow duration-300 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-[#1a1a2e]">Fast Service</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600">
              We pride ourselves on quick response times and efficient resolution of all your electrical issues.
            </CardContent>
          </Card>
          <Card className="border-none shadow-md hover:shadow-xl transition-shadow duration-300 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-[#1a1a2e]">Expert Technicians</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600">
              Our team consists of highly trained and certified professionals with years of industry experience.
            </CardContent>
          </Card>
          <Card className="border-none shadow-md hover:shadow-xl transition-shadow duration-300 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-[#1a1a2e]">24/7 Support</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600">
              Electrical emergencies don't wait for business hours, and neither do we. We're here around the clock.
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
