import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "../Components/Button";
import { AnimatedButton } from "../AnimatedButton";
import { SocialIcon } from "react-social-icons";

const Skills = [
  "html",
  "Css",
  "javaScript",
  "Core concept of React",
  "TailwindCssV4",
  "Vercel",
  "Netlify",
  "Supabase",
  "styled-Components",
  "Claude Code",
  "Continouse intigration ",
  "Continouse deployment",
];
export const Hero = () => {
  const SocialLinks = [
    {
      icon: (
        <SocialIcon network="github" url="https://github.com/LoneWolf-js" />
      ),
    },
    {
      icon: (
        <SocialIcon
          network="instagram"
          url="https://www.instagram.com/sweatydev13?igsh=OXVxbW1uMXJwMHp3"
        />
      ),
    },
    { icon: <SocialIcon network="x" url="https://x.com/gegeagtami44383" /> },

    {
      icon: (
        <SocialIcon
          network="linkedin"
          url="https://www.linkedin.com/in/akash-c-513846397?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        />
      ),
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="hero-bg"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in ">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary ">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse animation-delay-100" />
                Software Developer Specialist in React
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl  lg:text-7xl font-bold leading-tight animate-fade-in">
                Delivering impact with
                <br />
                <span className="text-primary glow-text">thoughtful</span>
                <br />
                <span className="font-serif italic font0-normal text-white">
                  precision
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-fit animate-fade-in animation-delay-200">
                My Name is Akash, a React specialist who builds clean,
                component-driven user interfaces and delivers polished,
                user-focused web experiences. I focus on writing maintainable
                React code, creating responsive and accessible UIs, and using
                modern frontend tooling and best practices to ship reliable
                features. I am currently learning backend technologies to
                broaden my skill set, and I am ready to start immediately as a
                React developer. I am eager to join a team where I can
                contribute to product development, collaborate with engineers
                and designers, and continue growing as a fullStack engineer🧑‍💻
              </p>
            </div>
            <div className="flex flex-wrap gap-2 animate-fade-in animation-delay-300">
              <Button size="lg">
                Contact me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedButton />
            </div>
            <div className="flex items-center flex-wrap gap-1 animate-dash-in-start  animate-duration-[3s]">
              <span className="font-bold text-sm text-muted-foreground animate-pulse">
                Follow Me:
              </span>
              {SocialLinks.map((Social, index) => (
                <span key={index} className="hover:animate-jelly">
                  {Social.icon}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="relative rounded-3xl p-2 glow-border">
              <div
                className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/40
               via-transparent to-primary/20 blur-2xl animate-pulse"
              />
              <div>
                <img
                  src="/profilePhoto.png"
                  alt="akash photo"
                  className=" w-fit lg:w-500 sm:aspect-1/2 md:aspect-3/4 object-cover animate-fade-in animation-delay-300  rounded-2xl "
                />

                <div className="  absolute  -bottom-4 -right-4 glass rounded-2xl px-4 py-3 animate-float animate-duration-[5s]">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available For Work
                    </span>
                  </div>
                </div>

                <div className="absolute -top-4 -left-4 glass px-4 py-3 rounded-full animate-float animate-duration-[6s] ">
                  <span className="text-primary text-2xl font-bold">1+</span>
                  <div className="text-xs text-muted-foreground">
                    Years of experience
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className=" mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Currently Working With These Technologies
          </p>

          <div className="relative overflow-hidden">
            <div className="flex items-center justify-center animate-marquee">
              {[...Skills, ...Skills].map((skill, index) => (
                <div
                  key={index}
                  className="shrink-0 px-8 py-4 text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground cursor-pointer"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <a
            href="#about"
            className="flex  flex-col items-center justify-center text-sm font-semibold text-muted-foreground/50
         hover:text-muted-foreground cursor-pointer"
          >
            <button>SCROLL</button>
            <ChevronDown className="animate-bounce animate-duration-[2s]" />
          </a>
        </div>
      </div>
    </section>
  );
};
