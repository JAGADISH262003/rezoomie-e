
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-4xl font-bold tracking-tight">Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none space-y-4">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>
            Your privacy is important to us. It is Rezoomie's policy to respect your privacy regarding any information we may collect from you across our website, and other sites we own and operate.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">1. Information we collect</h2>
          <p>
            We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">2. How we use your information</h2>
          <p>
            We use the information we collect in various ways, including to:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Provide, operate, and maintain our website</li>
            <li>Improve, personalize, and expand our website</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Communicate with you, either directly or through one of our partners, for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes</li>
            <li>Send you emails</li>
            <li>Find and prevent fraud</li>
          </ul>
          <h2 className="text-2xl font-semibold mt-6 mb-3">3. Security</h2>
          <p>
            The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
          </p>
          <p>
            This policy is effective as of {new Date().toLocaleDateString()}.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrivacyPolicy;
