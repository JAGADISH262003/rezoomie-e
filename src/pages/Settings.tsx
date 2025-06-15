
import React, { useState, useEffect } from 'react';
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
import { Cog, Bell, Link as LinkIcon, Accessibility, Info, Save, RotateCcw } from 'lucide-react';
import { toast } from "sonner";
import { supabase } from '@/integrations/supabase/client';
import KeyboardShortcutsDialog from '@/components/KeyboardShortcutsDialog';
import { type Provider } from '@supabase/supabase-js';

type Font = 'inter' | 'roboto' | 'playfair';
type PreviewLayout = 'split' | 'modal';
type ColorTheme = 'violet' | 'rose' | 'emerald' | 'sky';

const providerMap: { [key: string]: Provider } = {
  'LinkedIn': 'linkedin_oidc',
  'GitHub': 'github',
  'Google': 'google',
};

const Settings = () => {
  // --- STATE MANAGEMENT ---
  // Appearance
  const [font, setFont] = useState<Font>(() => (localStorage.getItem('app-font') as Font) || 'inter');
  const [colorTheme, setColorTheme] = useState<ColorTheme>(() => (localStorage.getItem('app-color-theme') as ColorTheme) || 'violet');
  const [previewLayout, setPreviewLayout] = useState<PreviewLayout>(() => (localStorage.getItem('app-preview-layout') as PreviewLayout) || 'split');

  // General
  const [language, setLanguage] = useState(() => localStorage.getItem('app-language') || 'en');
  const [landingPage, setLandingPage] = useState(() => localStorage.getItem('app-landing-page') || '/');
  const [autoSave, setAutoSave] = useState(() => localStorage.getItem('app-auto-save') !== 'false'); // default true
  const [docType, setDocType] = useState(() => localStorage.getItem('app-doc-type') || 'resume');
  
  // Notifications
  const [emailNotifications, setEmailNotifications] = useState(() => localStorage.getItem('app-email-notifications') !== 'false'); // default true
  const [resumeActivity, setResumeActivity] = useState(() => localStorage.getItem('app-resume-activity') !== 'false'); // default true
  const [portfolioUpdates, setPortfolioUpdates] = useState(() => localStorage.getItem('app-portfolio-updates') !== 'false'); // default true
  const [templateAnnouncements, setTemplateAnnouncements] = useState(() => localStorage.getItem('app-template-announcements') === 'true'); // default false
  const [productUpdates, setProductUpdates] = useState(() => localStorage.getItem('app-product-updates') === 'true'); // default false

  // Accessibility
  const [fontSize, setFontSize] = useState(() => parseInt(localStorage.getItem('app-font-size') || '2', 10));
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('app-high-contrast') === 'true');
  const [reduceMotion, setReduceMotion] = useState(() => localStorage.getItem('app-reduce-motion') === 'true');
  const [screenReader, setScreenReader] = useState(() => localStorage.getItem('app-screen-reader-mode') === 'true');
  const [showShortcuts, setShowShortcuts] = useState(false);

  // --- EFFECTS TO APPLY SETTINGS ---
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-inter', 'font-roboto', 'font-playfair');
    root.classList.add(`font-${font}`);
    localStorage.setItem('app-font', font);
  }, [font]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-violet', 'theme-rose', 'theme-emerald', 'theme-sky');
    root.classList.add(`theme-${colorTheme}`);
    localStorage.setItem('app-color-theme', colorTheme);
  }, [colorTheme]);
  
  useEffect(() => {
    localStorage.setItem('app-preview-layout', previewLayout);
  }, [previewLayout]);

  useEffect(() => {
    const root = document.documentElement;
    const sizes = ['text-sm', 'text-base', 'text-lg', 'text-xl'];
    root.classList.remove(...sizes);
    root.classList.add(sizes[fontSize - 1]);
    localStorage.setItem('app-font-size', String(fontSize));
  }, [fontSize]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
    localStorage.setItem('app-high-contrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
    localStorage.setItem('app-reduce-motion', String(reduceMotion));
  }, [reduceMotion]);

  useEffect(() => {
    document.documentElement.classList.toggle('sr-mode', screenReader);
    localStorage.setItem('app-screen-reader-mode', String(screenReader));
  }, [screenReader]);

  // General settings effects
  useEffect(() => { localStorage.setItem('app-language', language); }, [language]);
  useEffect(() => { localStorage.setItem('app-landing-page', landingPage); }, [landingPage]);
  useEffect(() => { localStorage.setItem('app-auto-save', String(autoSave)); }, [autoSave]);
  useEffect(() => { localStorage.setItem('app-doc-type', docType); }, [docType]);

  // Notification settings effects
  useEffect(() => { localStorage.setItem('app-email-notifications', String(emailNotifications)); }, [emailNotifications]);
  useEffect(() => { localStorage.setItem('app-resume-activity', String(resumeActivity)); }, [resumeActivity]);
  useEffect(() => { localStorage.setItem('app-portfolio-updates', String(portfolioUpdates)); }, [portfolioUpdates]);
  useEffect(() => { localStorage.setItem('app-template-announcements', String(templateAnnouncements)); }, [templateAnnouncements]);
  useEffect(() => { localStorage.setItem('app-product-updates', String(productUpdates)); }, [productUpdates]);


  // --- HANDLERS ---
  const handleApplyTheme = () => {
    toast.success("Appearance settings applied!");
  };

  const handleConnect = async (platform: string) => {
    const provider = providerMap[platform];
    if (!provider) return;

    toast.info(`Redirecting to ${platform} for authentication...`);
    const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
            redirectTo: window.location.href,
        }
    });
    if (error) {
        toast.error(`Failed to connect with ${platform}`, {
            description: error.message,
        });
    }
  };

  const handleSaveAllChanges = () => {
    // All changes are already saved via useEffects as they are made.
    // This button can provide user feedback that everything is up to date.
    toast.success("All settings have been saved successfully!");
  };

  const handleResetAllSettings = () => {
    // Reset Appearance
    setFont('inter');
    setColorTheme('violet');
    setPreviewLayout('split');
    
    // Reset Accessibility
    setFontSize(2);
    setHighContrast(false);
    setReduceMotion(false);
    setScreenReader(false);

    // Reset General
    setLanguage('en');
    setLandingPage('/');
    setAutoSave(true);
    setDocType('resume');

    // Reset Notifications
    setEmailNotifications(true);
    setResumeActivity(true);
    setPortfolioUpdates(true);
    setTemplateAnnouncements(false);
    setProductUpdates(false);
    
    toast.info("All settings have been reset to their default values.", {
      description: "Your preferences are back to the factory settings."
    });
  };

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
                  <Select value={language} onValueChange={setLanguage}>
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
                  <Select value={landingPage} onValueChange={setLandingPage}>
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
                  <Switch id="auto-save" checked={autoSave} onCheckedChange={setAutoSave} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="doc-type">Default document type</Label>
                  <Select value={docType} onValueChange={setDocType}>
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
                   <Select value={font} onValueChange={(v) => setFont(v as Font)}>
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
                    <Button size="icon" className="h-8 w-8 rounded-full bg-violet-500" onClick={() => setColorTheme('violet')} />
                    <Button size="icon" className="h-8 w-8 rounded-full bg-rose-500" onClick={() => setColorTheme('rose')} />
                    <Button size="icon" className="h-8 w-8 rounded-full bg-emerald-500" onClick={() => setColorTheme('emerald')} />
                    <Button size="icon" className="h-8 w-8 rounded-full bg-sky-500" onClick={() => setColorTheme('sky')} />
                  </div>
                </div>
                 <div className="flex items-center justify-between">
                  <Label>Preview Layout Style</Label>
                   <Select value={previewLayout} onValueChange={(v) => setPreviewLayout(v as PreviewLayout)}>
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
                 <Button onClick={handleApplyTheme}>Apply Theme</Button>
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
                    <Switch id="email-notifications" checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>
                <div className="space-y-4 pl-4 border-l-2 ml-2">
                    <div className="flex items-center justify-between">
                        <Label>Resume activity</Label>
                        <Switch id="resume-activity" checked={resumeActivity} onCheckedChange={setResumeActivity} />
                    </div>
                     <div className="flex items-center justify-between">
                        <Label>Portfolio updates</Label>
                        <Switch id="portfolio-updates" checked={portfolioUpdates} onCheckedChange={setPortfolioUpdates} />
                    </div>
                     <div className="flex items-center justify-between">
                        <Label>Template announcements</Label>
                        <Switch id="template-announcements" checked={templateAnnouncements} onCheckedChange={setTemplateAnnouncements} />
                    </div>
                     <div className="flex items-center justify-between">
                        <Label>Product updates</Label>
                        <Switch id="product-updates" checked={productUpdates} onCheckedChange={setProductUpdates} />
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
                 {Object.keys(providerMap).map(platform => (
                    <div key={platform} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                            <div className="h-8 w-8 bg-muted rounded-full"></div>
                            <span className="font-medium">{platform}</span>
                        </div>
                        <Button variant="outline" onClick={() => handleConnect(platform)}>Connect</Button>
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
                    <Slider value={[fontSize]} onValueChange={(v) => setFontSize(v[0])} min={1} max={4} step={1} />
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
                    <Switch id="high-contrast" checked={highContrast} onCheckedChange={setHighContrast} />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label>Reduce Motion</Label>
                        <p className="text-sm text-muted-foreground">Disable animations and transitions.</p>
                    </div>
                    <Switch id="reduce-motion" checked={reduceMotion} onCheckedChange={setReduceMotion} />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label>Screen Reader Mode</Label>
                        <p className="text-sm text-muted-foreground">Optimize for use with screen readers.</p>
                    </div>
                    <Switch id="screen-reader" checked={screenReader} onCheckedChange={setScreenReader} />
                </div>
                <div>
                  <Button variant="outline" onClick={() => setShowShortcuts(true)}>Keyboard Shortcuts</Button>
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
        <Button variant="ghost" onClick={handleResetAllSettings}><RotateCcw />Reset All Settings</Button>
        <Button onClick={handleSaveAllChanges}><Save />Save All Changes</Button>
      </div>
      <KeyboardShortcutsDialog open={showShortcuts} onOpenChange={setShowShortcuts} />
    </div>
  );
};

export default Settings;
