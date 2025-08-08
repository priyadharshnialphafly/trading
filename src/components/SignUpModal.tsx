import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { useState } from "react";

const SignUpModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hidden trigger for opening modal */}
      <button 
        id="signup-modal" 
        onClick={() => setIsOpen(true)}
        className="hidden"
      />

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Modal Content */}
          <Card className="relative w-full max-w-md trading-card animate-scale-in">
            <div className="absolute right-4 top-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </Button>
            </div>

            <div className="p-8">
              <div className="text-center mb-6">
                <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  Join Alpha Traders
                </div>
                <p className="text-muted-foreground">
                  Start your trading education journey today
                </p>
              </div>

              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input 
                    id="fullName" 
                    type="text" 
                    placeholder="Enter your full name"
                    className="bg-secondary/50 border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="Enter your email"
                    className="bg-secondary/50 border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Create a password"
                    className="bg-secondary/50 border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Trading Experience</Label>
                  <select 
                    id="experience" 
                    className="w-full px-3 py-2 bg-secondary/50 border border-border/50 rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="">Select your level</option>
                    <option value="beginner">Complete Beginner</option>
                    <option value="some">Some Experience</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <Button 
                  type="submit" 
                  className="w-full glow-button bg-gradient-primary hover:shadow-glow"
                  size="lg"
                >
                  Create Account
                </Button>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <a href="#" className="text-primary hover:underline">
                      Sign in
                    </a>
                  </p>
                </div>

                <div className="text-center pt-4 border-t border-border/50">
                  <p className="text-xs text-muted-foreground">
                    By creating an account, you agree to our{" "}
                    <a href="#" className="text-primary hover:underline">Terms of Service</a>
                    {" "}and{" "}
                    <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                  </p>
                </div>
              </form>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};

export default SignUpModal;