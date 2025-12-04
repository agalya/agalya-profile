import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          <header className="h-16 flex items-center border-b border-primary/20 px-6 bg-background/95 backdrop-blur sticky top-0 z-10">
            <SidebarTrigger />
            <h2 className="ml-4 text-xl font-display font-bold text-primary">Profile</h2>
          </header>
          
          <main className="flex-1 px-2 sm:px-4 lg:px-6 pt-6 pb-8 overflow-x-hidden">
            <Tabs defaultValue="about" className="w-full max-w-6xl mx-auto px-2 sm:px-4">
              <TabsList className="grid w-full grid-cols-5 mb-8 bg-secondary border border-primary/20">
                <TabsTrigger value="about" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">About</TabsTrigger>
                <TabsTrigger value="experience" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Experience</TabsTrigger>
                <TabsTrigger value="skills" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Skills</TabsTrigger>
                <TabsTrigger value="education" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Education</TabsTrigger>
                <TabsTrigger value="contact" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Contact</TabsTrigger>
              </TabsList>
              
              <TabsContent value="about" className="px-2 sm:px-4">
                <About />
              </TabsContent>
              
              <TabsContent value="experience" className="px-2 sm:px-4">
                <Experience />
              </TabsContent>
              
              <TabsContent value="skills" className="px-2 sm:px-4">
                <Skills />
              </TabsContent>
              
              <TabsContent value="education" className="px-2 sm:px-4">
                <Education />
              </TabsContent>
              
              <TabsContent value="contact" className="px-2 sm:px-4">
                <Contact />
              </TabsContent>
            </Tabs>
          </main>
          
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
