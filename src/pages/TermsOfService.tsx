
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const TermsOfService = () => {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-4xl font-bold tracking-tight">Terms of Service</CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none space-y-4">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>
            Please read these terms and conditions carefully before using Our Service.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">1. Agreement to Terms</h2>
          <p>
            By using our Service, you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">2. Accounts</h2>
          <p>
            When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">3. Intellectual Property</h2>
          <p>
            The Service and its original content, features and functionality are and will remain the exclusive property of Rezoomie and its licensors.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">4. Termination</h2>
          <p>
            We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default TermsOfService;
