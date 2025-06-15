
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Upload, Trash2, Palette, CreditCard, Bookmark, Lock, User } from 'lucide-react';
import { ThemeToggle } from "@/components/ThemeToggle";

const Account = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">My Account</h1>
        <p className="text-muted-foreground">Manage your account settings, preferences, and subscription.</p>
      </header>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src="/placeholder.svg" alt="User avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">User</h2>
              <p className="text-muted-foreground">user@example.com</p>
            </div>
            <Button variant="outline"><Upload className="mr-2 h-4 w-4" /> Change Picture</Button>
          </div>
        </CardHeader>
      </Card>
      
      <div className="flex flex-col md:flex-row gap-8">
        <Tabs defaultValue="profile" orientation="vertical" className="flex-shrink-0 md:w-48">
          <TabsList className="w-full h-full flex md:flex-col justify-start items-stretch">
            <TabsTrigger value="profile" className="justify-start gap-2"><User className="h-4 w-4" />Profile</TabsTrigger>
            <TabsTrigger value="preferences" className="justify-start gap-2"><Palette className="h-4 w-4" />Preferences</TabsTrigger>
            <TabsTrigger value="subscription" className="justify-start gap-2"><CreditCard className="h-4 w-4" />Subscription</TabsTrigger>
            <TabsTrigger value="templates" className="justify-start gap-2"><Bookmark className="h-4 w-4" />Saved Templates</TabsTrigger>
            <TabsTrigger value="security" className="justify-start gap-2"><Lock className="h-4 w-4" />Security</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex-1">
            <Tabs defaultValue="profile" className="w-full">
                <TabsContent value="profile" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle>Profile</CardTitle>
                      <CardDescription>Update your personal details here.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="fullName">Full Name</Label>
                          <Input id="fullName" defaultValue="User" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input id="email" type="email" defaultValue="user@example.com" disabled />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <Input id="location" placeholder="San Francisco, CA" />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="linkedin">LinkedIn</Label>
                          <Input id="linkedin" placeholder="https://linkedin.com/in/..." />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="github">GitHub</Label>
                          <Input id="github" placeholder="https://github.com/..." />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button>Save Changes</Button>
                    </CardFooter>
                  </Card>
                </TabsContent>

                <TabsContent value="preferences" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle>Preferences</CardTitle>
                      <CardDescription>Customize your experience on Rezoomie.</CardDescription>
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
                        <div>
                          <Label>Default Document Type</Label>
                          <p className="text-sm text-muted-foreground">Select what you create by default.</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline">Resume</Button>
                            <Button variant="secondary">Portfolio</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="subscription" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle>Subscription</CardTitle>
                      <CardDescription>Manage your billing and subscription plan.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 border rounded-lg bg-primary/5">
                        <p>You are currently on the <span className="font-bold text-primary">Free Plan</span>.</p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Upgrade to Pro to unlock advanced templates, analytics, and unlimited creations.
                      </p>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                      <Button>Upgrade Plan</Button>
                      <Button variant="outline">Cancel Subscription</Button>
                    </CardFooter>
                  </Card>
                </TabsContent>

                <TabsContent value="templates" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle>Saved Templates</CardTitle>
                      <CardDescription>Your collection of saved resume and portfolio templates.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[...Array(2)].map((_, i) => (
                          <Card key={i}>
                            <div className="aspect-video bg-muted flex items-center justify-center rounded-t-lg">
                              <p className="text-muted-foreground">Template Preview</p>
                            </div>
                            <CardFooter className="p-4 flex justify-between items-center">
                              <p className="font-semibold">Modern CV {i+1}</p>
                              <Button variant="ghost" size="sm">Use</Button>
                            </CardFooter>
                          </Card>
                        ))}
                      </div>
                      <p className="text-center text-muted-foreground mt-4">No saved templates yet.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="security" className="mt-0">
                  <Card>
                    <CardHeader>
                      <CardTitle>Security</CardTitle>
                      <CardDescription>Manage your password and account security settings.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input id="currentPassword" type="password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input id="newPassword" type="password" />
                      </div>
                      <Button>Change Password</Button>
                    </CardContent>
                    <CardContent className="border-t pt-6 mt-6 space-y-6">
                       <div className="flex items-center justify-between">
                        <div>
                          <Label>Two-Factor Authentication (2FA)</Label>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security.</p>
                        </div>
                        <Switch />
                      </div>
                      <div className="space-y-2">
                        <Label>Login Activity</Label>
                        <p className="text-sm text-muted-foreground">
                          Last login: Chrome on macOS - a few seconds ago
                        </p>
                      </div>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline">Logout from all devices</Button>
                    </CardFooter>
                  </Card>
                </TabsContent>
            </Tabs>

            <Card className="mt-8 border-destructive">
                <CardHeader>
                    <CardTitle className="text-destructive">Delete Account</CardTitle>
                    <CardDescription>Permanently delete your account and all of your data.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                      This action is irreversible. Once you delete your account, there is no going back. Please be certain.
                  </p>
                </CardContent>
                <CardFooter>
                  <AlertDialog>
                      <AlertDialogTrigger asChild>
                          <Button variant="destructive"><Trash2 className="mr-2 h-4 w-4"/> Delete My Account</Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                          <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                          </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction className={buttonVariants({ variant: "destructive" })}>
                                  Delete Account
                              </AlertDialogAction>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                  </AlertDialog>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default Account;
