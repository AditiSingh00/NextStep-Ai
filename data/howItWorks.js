import { UserPlus, FileEdit, Users, LineChart } from "lucide-react";

export const howItWorks = [
  {
    title: "Professional Onboarding",
    description:
      "Provide your industry, skills, and experience for customized career recommendations.",
    icon: <UserPlus className="w-8 h-8 text-primary" />,
  },
  {
    title: "Craft Your Documents",
    description:
      "Generate polished, resumes and cover letters effortlessly using AI guidance.",
    icon: <FileEdit className="w-8 h-8 text-primary" />,
  },
  {
    title: "Prepare for Interviews",
    description:
      "Practice role-specific questions and get actionable AI feedback to improve your responses.",
    icon: <Users className="w-8 h-8 text-primary" />,
  },
  {
    title: "Track Your Progress",
    description:
      "Visualize your growth with clear analytics and insights on your preparation journey.",
    icon: <LineChart className="w-8 h-8 text-primary" />,
  },
];
