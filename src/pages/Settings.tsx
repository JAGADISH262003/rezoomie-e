
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Cog, Bell, Link as LinkIcon, Accessibility, Info } from 'lucide-react';

const Settings = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header className="space-y-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Personalize your Rezoomie experience.
        </p>
      </header>

      <Tabs defaultValue="general" orientation="vertical" className="flex flex-col md:flex-row gap-8">
        <TabsList className="w-full md:w-48 flex-shrink-0 h-full flex md:flex-col items-stretch justify-start">
          <TabsTrigger value="general" className="justify-start gap-2">General</TabsTrigger>
          <TabsTrigger value="appearance" className="justify-start gap-2"><Cog className="h-4 w-4" />Appearance</TabsTrigger>
          <TabsTrigger value="notifications" className="justify-start gap-2"><Bell className="h-4 w-4" />Notifications</TabsTrigger>
          <TabsTrigger value="integrations" className="justify-start gap-2"><LinkIcon className="h-4 w-4" />Integrations</TabsTrigger>
          <TabsTrigger value="accessibility" className="justify-start gap-2"><Accessibility className="h-4 w-4" />Accessibility</TabsTrigger>
          <TabsTrigger value="data" className="justify-start gap-2"><Info className="h-4 w-4" />Data & Privacy</TabsTrigger>
        </TabsList>
        
        <div className="flex-1">
          <TabsContent value="general" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Configure your application preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <Label htmlFor="language">Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="landing-page">Default landing page</Label>
                  <Select defaultValue="/">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select a page" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="/">Home</SelectItem>
                      <SelectItem value="/collection">My Collection</SelectItem>
                      <SelectItem value="/my-resumes">My Resumes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                    <div>
                        <Label>Auto-save</Label>
                        <p className="text-sm text-muted-foreground">Automatically save your work in progress.</p>
                    </div>
                  <Switch id="auto-save" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="doc-type">Default document type</Label>
                  <Select defaultValue="resume">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="resume">Resume</SelectItem>
                      <SelectItem value="portfolio">Portfolio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                 <Button variant="outline">Reset to Defaults</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize the look and feel of the app.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <Label>Theme</Label>
                        <p className="text-sm text-muted-foreground">Choose your preferred interface theme.</p>
                    </div>
                  <ThemeToggle />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="font-family">Font Family</Label>
                   <Select defaultValue="inter">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select a font" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inter">Inter</SelectItem>
                      <SelectItem value="roboto">Roboto Mono</SelectItem>
                      <SelectItem value="playfair">Playfair Display</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label>Primary Color</Label>
                  <div className="flex gap-2">
                    <Button size="icon" className="h-8 w-8 rounded-full bg-primary" />
                    <Button size="icon" className="h-8 w-8 rounded-full bg-rose-500" />
                    <Button size="icon" className="h-8 w-8 rounded-full bg-emerald-500" />
                    <Button size="icon" className="h-8 w-8 rounded-full bg-sky-500" />
                  </div>
                </div>
                 <div className="flex items-center justify-between">
                  <Label>Preview Layout Style</Label>
                   <Select defaultValue="split">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select a layout" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="split">Split View</SelectItem>
                      <SelectItem value="modal">Modal Preview</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                 <Button>Apply Theme</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Manage how you receive notifications.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="flex items-start justify-between">
                    <div>
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive emails about your account activity.</p>
                    </div>
                    <Switch id="email-notifications" defaultChecked />
                </div>
                <div className="space-y-4 pl-4 border-l-2 ml-2">
                    <div className="flex items-center justify-between">
                        <Label>Resume activity</Label>
                        <Switch id="resume-activity" defaultChecked/>
                    </div>
                     <div className="flex items-center justify-between">
                        <Label>Portfolio updates</Label>
                        <Switch id="portfolio-updates" defaultChecked/>
                    </div>
                     <div className="flex items-center justify-between">
                        <Label>Template announcements</Label>
                        <Switch id="template-announcements" />
                    </div>
                     <div className="flex items-center justify-between">
                        <Label>Product updates</Label>
                        <Switch id="product-updates" />
                    </div>
                </div>
              </CardContent>
               <CardFooter>
                 <Button>Save Preferences</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="integrations" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Integrations</CardTitle>
                <CardDescription>Connect with your favorite platforms.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 {['LinkedIn', 'GitHub', 'Google Drive', 'Dropbox'].map(platform => (
                    <div key={platform} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                            <div className="h-8 w-8 bg-muted rounded-full"></div>
                            <span className="font-medium">{platform}</span>
                        </div>
                        <Button variant="outline">Connect</Button>
                    </div>
                 ))}
              </CardContent>
              <CardFooter>
                 <Button variant="secondary">Manage Permissions</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="accessibility" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Accessibility</CardTitle>
                <CardDescription>Make Rezoomie work better for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Font Size</Label>
                    <Slider defaultValue={[2]} min={1} max={4} step={1} />
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Small</span>
                        <span>Default</span>
                        <span>Large</span>
                        <span>Extra Large</span>
                    </div>
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label>High Contrast</Label>
                        <p className="text-sm text-muted-foreground">Improve visibility and text readability.</p>
                    </div>
                    <Switch id="high-contrast" />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label>Reduce Motion</Label>
                        <p className="text-sm text-muted-foreground">Disable animations and transitions.</p>
                    </div>
                    <Switch id="reduce-motion" />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label>Screen Reader Mode</Label>
                        <p className="text-sm text-muted-foreground">Optimize for use with screen readers.</p>
                    </div>
                    <Switch id="screen-reader" />
                </div>
                <div>
                  <Button variant="outline">Keyboard Shortcuts</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Data & Privacy</CardTitle>
                <CardDescription>Manage your data and privacy settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline">Download Your Data</Button>
                <Button variant="outline">Clear Activity History</Button>
                <div>
                    <h3 className="font-medium">Account Activity</h3>
                    <ul className="text-sm text-muted-foreground list-disc pl-5 mt-2 space-y-1">
                        <li>Edited "Software Engineer" resume - 2 hours ago</li>
                        <li>Created "Web Developer" portfolio - 1 day ago</li>
                        <li>Saved "Modern" template - 3 days ago</li>
                    </ul>
                </div>
              </CardContent>
              <CardFooter className="flex-col items-start gap-2">
                  <p className="text-sm text-muted-foreground">
                    To request account deletion, please contact support.
                  </p>
                  <Link to="/#privacy" className="text-sm text-primary hover:underline">
                    View our Privacy Policy
                  </Link>
              </CardFooter>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
      
      <div className="sticky bottom-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 -mx-8 px-8 border-t flex justify-end gap-2">
        <Button variant="ghost">Reset All Settings</Button>
        <Button>Save All Changes</Button>
      </div>
    </div>
  );
};

export default Settings;
