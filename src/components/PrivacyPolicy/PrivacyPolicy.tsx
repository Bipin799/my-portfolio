import React from 'react';

// third-party
import { Card, CardContent } from '@/components/ui/card';

export const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Card className="glass-card p-6 sm:p-10 border-border/80">
        <CardContent className="space-y-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading mb-2">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted-foreground">Last Updated: September 1, 2024</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold font-heading">1. Information We Collect</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We may collect personal information such as your name, email address, and message
              details when you:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 pl-2">
              <li>Fill out our contact form</li>
              <li>Subscribe to newsletter updates</li>
              <li>Register for an account or authenticate on the platform</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold font-heading">2. How We Use Your Information</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We use collected information solely to:
            </p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 pl-2">
              <li>Provide and maintain portfolio services</li>
              <li>Respond directly to your inquiries and project proposals</li>
              <li>Enhance user interface performance and experience</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold font-heading">3. Data Security</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We implement industry-standard safeguards to protect against unauthorized access,
              alteration, or disclosure of your information.
            </p>
          </div>

          <p className="text-sm text-muted-foreground pt-4 border-t border-border">
            For questions regarding this policy, please reach out to{' '}
            <a
              href="mailto:bipin79it@gmail.com"
              className="text-primary hover:underline font-medium"
            >
              bipin79it@gmail.com
            </a>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrivacyPolicy;
