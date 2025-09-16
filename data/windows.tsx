import { About } from "@/components/Pages/About";
import Blog from "@/components/Pages/Blog";
import { Employment } from "@/components/Pages/Employment";
import { Projects } from "@/components/Pages/Projects";
import { Testimonials } from "@/components/Pages/Testimonials";
import { BookOpen, Briefcase, Folder, MessageSquare, User } from "lucide-react";

export const windowsData = [
  {
    id: "about",
    title: "About Me - Profile",
    component: <About />,
    icon: <User size={12} />,
    isMinimized: false,
    isVisible: false,
    zIndex: 4,
  },
  {
    id: "projects",
    title: "My Projects - Portfolio",
    component: <Projects />,
    icon: <Folder size={12} />,
    isMinimized: false,
    isVisible: false,
    zIndex: 3,
  },
  {
    id: "employment",
    title: "Employment History - Resume",
    component: <Employment />,
    icon: <Briefcase size={12} />,
    isMinimized: false,
    isVisible: false,
    zIndex: 2,
  },
  {
    id: "testimonials",
    title: "Testimonials - References",
    component: <Testimonials />,
    icon: <MessageSquare size={12} />,
    isMinimized: false,
    isVisible: false,
    zIndex: 1,
  },
  {
    id: "blog",
    title: "Developer Blog - Articles",
    component: <Blog />,
    icon: <BookOpen size={12} />,
    isMinimized: false,
    isVisible: false,
    zIndex: 0,
  },
];
