import { BookOpen, ClipboardCheck, Compass, FileText, GraduationCap } from "lucide-react";

const class10HomePath = {
  number: "10",
  level: "CLASS 10",
  title: "Build strong foundations",
  description: "Revise core subjects and practise with Bihar Board papers and mock tests.",
  icon: GraduationCap,
  links: [
    { label: "Explore subjects", path: "/class10/bihar/subjects", icon: BookOpen },
    { label: "Previous year papers", path: "/class10/bihar/previous-papers", icon: FileText },
    { label: "Take a mock test", path: "/class10/bihar/mock-test", icon: ClipboardCheck },
    { label: "Study guide", path: "/guide/class10", icon: Compass },
  ],
};

export default class10HomePath;
