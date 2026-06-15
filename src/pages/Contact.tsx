import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";

export function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in zoom-in-95 duration-700">
      <Card className="border-none shadow-2xl bg-white/95 backdrop-blur-md overflow-hidden">
        <div className="bg-[#1a1a2e] p-8 text-center text-white">
          <CardTitle className="text-3xl font-bold mb-2">Contact Us</CardTitle>
          <CardDescription className="text-gray-300 text-lg">
            Submit this form to test out Netlify's built-in serverless form capture.
          </CardDescription>
        </div>
        
        <CardContent className="p-8">
          <form name="contact-test" method="POST" data-netlify="true" className="space-y-6">
            <input type="hidden" name="form-name" value="contact-test" />
            
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold text-gray-700">Name</Label>
              <Input 
                type="text" 
                id="name" 
                name="name" 
                required 
                placeholder="Enter your name" 
                className="focus-visible:ring-[#00fff5] transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Email</Label>
              <Input 
                type="email" 
                id="email" 
                name="email" 
                required 
                placeholder="Enter your email" 
                className="focus-visible:ring-[#00fff5] transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-semibold text-gray-700">Message</Label>
              <Textarea 
                id="message" 
                name="message" 
                rows={5} 
                required 
                placeholder="Type your message here..." 
                className="resize-none focus-visible:ring-[#00fff5] transition-all"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-[#1a1a2e] hover:bg-[#00fff5] hover:text-[#1a1a2e] text-white transition-all duration-300 h-12 text-lg font-semibold flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
