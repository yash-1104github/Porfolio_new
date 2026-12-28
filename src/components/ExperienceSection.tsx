import React from "react";
import { Calendar, MapPin } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";

const Bold = ({ children }: { children: React.ReactNode }) => (
  <span className="font-semibold text-foreground">{children}</span>
);

const ExperienceSection = () => {
  const experiences = [
    {
      company: "TatvaOps",
      role: "Software Developer",
      duration: "January 2026 - Present",
      location: "Bengaluru, India",
      achievements: [
        <>
          Owned the end-to-end interface of multiple platforms with modern
          design and layouts, cumulative <Bold>74+</Bold> pages.{" "}
          <Bold>Shipped</Bold> more than <Bold>21+</Bold> production-grade
          features for the application. Built <Bold>50+</Bold> pages dynamic PDF
          generation feature, <Bold>Payment Integration</Bold>,{" "}
          <Bold>Central Cabinet</Bold>, <Bold>Video call</Bold> and more.
        </>,
        <>
          Achieved Google Search rank average position from{" "}
          <Bold>6.8 to 3.2</Bold> in <Bold>4 months</Bold> duration and
          achieved overall <Bold>96 SEO</Bold> score, Lighthouse score from{" "}
          <Bold>85 to 99</Bold> in <Bold>100+ pages</Bold> across platforms.
        </>,
        <>
          Worked on <Bold>10</Bold> different microservice-architecture backend
          repositories, building APIs and designing DB schemas for different
          services integrated across <Bold>8+</Bold> real-time products having{" "}
          <Bold>4,000+</Bold> active users.
        </>,
        <>
          Developed application with modern frontend optimization techniques,
          i.e. <Bold>Infinite scrolling</Bold>, <Bold>cache</Bold>,{" "}
          <Bold>Filtering</Bold>, <Bold>Virtualization</Bold>,{" "}
          <Bold>Pagination</Bold> resulting in better user experience and
          increased active user engagement time from{" "}
          <Bold>1.67 min to 4.15 min</Bold>.
        </>,
        <>
          Improved security by setting auth tokens in cookies instead of local
          storage. Built a central shared library for frontend UI components
          used across platforms. Resolved <Bold>57+</Bold> production bugs and{" "}
          <Bold>658+</Bold> staging bugs.
        </>,
      ],
    },
    {
      company: "Material Depot",
      role: "Software Developer",
      duration: "June 2025 - November 2025",
      location: "Bengaluru, India",
      achievements: [
        <>
          Worked on developing modern frontend pages i.e. product detail page,
          product view page, payment, header, footer component cumulative{" "}
          <Bold>25+ pages</Bold> and <Bold>100+</Bold> components integrated
          with <Bold>TanStack Query</Bold> to achieve{" "}
          <Bold>server side rendering</Bold>.
        </>,
        <>
          Successfully achieved on average load time of pages under{" "}
          <Bold>0.68 sec from 1.2 sec</Bold> using Next.js optimization image
          delivery, long lived cache added page titles, descriptions, canonical
          URLs.
        </>,
        <>
          <Bold>Revamped data entry pipeline</Bold> impacting{" "}
          <Bold>200+</Bold> forms by automating validation workflows and
          relevant warning messages, error detection and data comparison
          through <Bold>AI Agent</Bold> models, reduce manual rechecking time
          from <Bold>30 min to 5 min</Bold>.
        </>,
        <>
          Improved procurement automation by redesigning product availability
          checks and removing manual vendor and warehouse selections, speeding
          up workflows time <Bold>45%</Bold> reduce sales people work time.
        </>,
        <>
          Developed scalable multi-role form systems for customers, sales, and
          retailers with permission-based logic used by{" "}
          <Bold>sales, operation, marketing</Bold> teams.
        </>,
      ],
    },
    {
      company: "Octanet",
      role: "Software Developer",
      duration: "May 2024 - July 2024",
      location: "Remote, India",
      achievements: [
        <>
          Joined a team to build applications that retrieve information about
          various genres of books, comics, and movies, and revamped the code
          using Next.js for faster reload, resulting in a{" "}
          <Bold>77%</Bold> traffic increase and achieving{" "}
          <Bold>95% SEO</Bold> score.
        </>,
        <>
          Added <Bold>CI/CD pipeline</Bold> scripts to automate the build
          process, resulting in <Bold>40%</Bold> fewer build errors; used{" "}
          <Bold>Docker</Bold> to containerize.
        </>,
      ],
    },
  ];


  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            Work Experience
          </h2>
           <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the impact I've made
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ staggerChildren: 0.2 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7 }}
            >
              <Card className="glass border-glass-border/30 hover:border-primary/50 transition-all duration-300 hover:shadow-elegant">
                <CardHeader>
                  <div className="flex flex-col md:flex-row text-justify md:items-center justify-around md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl md:text-2xl text-primary mb-2 italic">
                        {exp.company}
                      </CardTitle>
                      <CardDescription className="text-lg font-bold italic flex-1 text-foreground">
                        {exp.role}
                      </CardDescription>
                    </div>
                    <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span className="font-bold text-foreground">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span className="italic">{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                {/* Achievements */}
                <CardContent>
                  <motion.ul
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                      visible: {
                        transition: {
                          staggerChildren: 0.1,
                        },
                      },
                    }}
                    className="space-y-3"
                  >
                    {exp.achievements.map((achievement, achievementIndex) => (
                      <motion.li
                        key={achievementIndex}
                        variants={{
                          hidden: { opacity: 0, x: -20 },
                          visible: { opacity: 1, x: 0 },
                        }}
                        transition={{ duration: 0.4 }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="leading-relaxed">{achievement}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
