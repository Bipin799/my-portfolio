import React from 'react';

// third-party
import { Card, CardContent } from '@/components/ui/card';

export const TermsOfService = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Card className="glass-card p-6 sm:p-10 border-border/80">
        <CardContent className="space-y-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading mb-2">
              Terms of Service
            </h1>
            <p className="text-sm text-muted-foreground">Last Updated: September 1, 2024</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold font-heading">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              By accessing and using this website, you agree to be bound by these Terms of Service.
              If you do not agree, please do not use this site.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold font-heading">2. User Responsibilities</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">You agree not to:</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 pl-2">
              <li>Use the site for any unlawful or prohibited purpose</li>
              <li>Attempt to gain unauthorized access to any system, server, or API</li>
              <li>Upload or transmit harmful code, viruses, or malicious payloads</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold font-heading">3. Intellectual Property</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              All project designs, source code samples, and content on this portfolio belong to
              Bipin Prajapati unless otherwise credited.
            </p>
          </div>

          <p className="text-sm text-muted-foreground pt-4 border-t border-border">
            We reserve the right to modify these terms at any time. Continued usage implies
            acceptance of revised terms.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default TermsOfService;
