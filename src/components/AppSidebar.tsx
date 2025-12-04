import React from "react";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  // When expanded on mobile use slightly transparent white, keep bg-card on sm+ screens.
  const sidebarClass = isCollapsed
    ? `w-16 !bg-card !border-r !border-primary/10 text-foreground transition-colors`
    : `w-80 bg-white/90 sm:!bg-card !border-r !border-primary/10 text-foreground transition-colors`;

  return (
    <Sidebar className={sidebarClass} collapsible="icon">
      {/* Header: use transparent white on mobile, bg-card on sm+ */}
      <SidebarHeader className="p-6 bg-white/90 sm:bg-card">
        {!isCollapsed && (
          <div className="space-y-4">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-48 h-64 border-2 border-primary/50 rounded-lg overflow-hidden shadow-card bg-white/90 sm:bg-card">
                <img
                  src="/Profile%20photo.jpg"
                  alt="Agalya K"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    const fallback = target.nextElementSibling as HTMLElement | null;
                    if (fallback) fallback.style.display = "flex";
                  }}
                />
                <div className="hidden w-full h-full bg-primary/20 items-center justify-center">
                  <span className="text-primary text-2xl font-bold">AK</span>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <h1 className="text-3xl font-display font-bold tracking-tight text-center">
                  Agalya K
                </h1>
                <p className="text-primary text-sm font-medium tracking-wide uppercase text-center">
                  Observability Specialist
                </p>
              </div>
            </div>
          </div>
        )}

        {isCollapsed && (
          <div className="flex items-center justify-center">
            <div className="relative w-10 h-12 border border-primary/50 rounded overflow-hidden bg-card">
              <img
                src="/Profile%20photo.jpg"
                alt="AK"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const fallback = target.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div className="hidden w-full h-full bg-primary/20 items-center justify-center">
                <span className="text-primary font-bold text-xs">AK</span>
              </div>
            </div>
          </div>
        )}
      </SidebarHeader>

      {/* Content: matches parent's transparent white on mobile */}
      <SidebarContent className="px-6 bg-white/90 sm:bg-card">
        {!isCollapsed && (
          <div className="space-y-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building scalable observability solutions and telemetry pipelines for enterprise systems
            </p>

            <div className="space-y-3">
              <a
                href="mailto:agalya.k10@outlook.com"
                className="flex items-center gap-2 text-sm hover:text-primary transition-smooth"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>agalya.k10@outlook.com</span>
              </a>

              <a
                href="https://wa.me/917708944004"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-primary transition-smooth"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 7708944004</span>
              </a>

              <a
                href="https://www.linkedin.com/in/agalya-kandasamy"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn — Agalya K"
                className="flex items-center gap-2 text-sm hover:text-primary transition-smooth group"
              >
                <div className="p-1 rounded bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                  {/* LinkedIn mark */}
                  <svg
                    className="h-4 w-4 text-[#0a66c2] transition-colors"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
                  </svg>
                </div>
                <span>LinkedIn Profile</span>
              </a>

              {/* GitHub link added below LinkedIn */}
              <a
                href="https://github.com/agalya"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub — agalya"
                className="flex items-center gap-2 text-sm hover:text-primary transition-smooth group"
              >
                <div className="p-1 rounded bg-primary/10 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                  {/* GitHub mark */}
                  <svg
                    className="h-4 w-4 text-foreground transition-colors group-hover:text-foreground"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.111.82-.261.82-.58 0-.287-.011-1.244-.017-2.254-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.76-1.605-2.665-.304-5.467-1.332-5.467-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 013.005-.404c1.02.005 2.047.138 3.005.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.652.243 2.873.119 3.176.77.84 1.233 1.911 1.233 3.221 0 4.61-2.807 5.624-5.48 5.921.43.371.815 1.102.815 2.222 0 1.604-.014 2.896-.014 3.292 0 .322.216.697.825.579C20.565 21.796 24 17.299 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                </div>
                <span>GitHub — agalya</span>
              </a>
            </div>
          </div>
        )}
      </SidebarContent>

      <SidebarFooter className="p-6 bg-white/90 sm:bg-card">
        {!isCollapsed && (
          <Button
            size="lg"
            className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-smooth"
            asChild
          >
            <a href="mailto:agalya.k10@outlook.com">
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </a>
          </Button>
        )}

        {isCollapsed && (
          <Button
            size="icon"
            className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-smooth"
            asChild
          >
            <a href="mailto:agalya.k10@outlook.com">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;