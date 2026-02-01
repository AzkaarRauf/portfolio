import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ai-email-platform",
    title: "AI Email Platform",
    description:
      "A modern email platform powered by AI for smart composition, automated responses, and intelligent inbox management. Built with a focus on performance and user experience.",
    technologies: ["React.js", "TanStack Query", "Tailwind CSS"],
  },
  {
    id: "ats-system",
    title: "ATS System (Next.js SaaS)",
    description:
      "A comprehensive Applicant Tracking System SaaS application that streamlines recruitment workflows, candidate management, and hiring pipeline automation.",
    technologies: ["Next.js", "React", "Node.js"],
  },
  {
    id: "webrtc-video-interview",
    title: "WebRTC Video Interview",
    description:
      "Real-time video interview platform enabling seamless peer-to-peer video communication for remote hiring processes with recording and scheduling features.",
    technologies: ["React", "WebRTC", "PeerJS"],
  },
  {
    id: "event-management-backend",
    title: "Event Management Backend",
    description:
      "Scalable backend system for event management featuring ticketing, attendee management, real-time notifications, and comprehensive analytics dashboard.",
    technologies: ["Node.js", "Express", "MySQL", "AWS"],
  },
];
