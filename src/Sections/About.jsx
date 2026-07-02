export const About = () => {
  return (
    <section className="py-10  relative overflow-hidden animate-dash-in-start animate-duration-[7s] ">
      <div className="space-y-10 flex items-center justify-center ">
        <span className="text-sm font-sans text-muted-foreground ">
          ABOUT ME
        </span>
      </div>

      <div className=" relative text-2xl md:text-4xl  font-semibold mt-6 font-sans px-5 py-3  sm:flex items-center justify-evenly gap-3 sm:mx-30  sm:my-5 ">
        <h1>
          Building one component at a time <br />
          <span className="text-primary">for future</span>
        </h1>

        <div className="md:text-xl text-xl font-light font-sans text-muted-foreground">
          <span>
            <p>
              <li className="text-primary list-none">
                Let's Keep it short here!
              </li>
              <br />I build user‑first interfaces with React and I'm actively
              learning backend technologies to grow into a full‑stack developer.
              I love learning new tools, improving developer workflows, and
              contributing to projects where I can both teach and learn from
              teammates. personally maintain code base with modern practises and
              implement short hand functions for long logics that causes
              unwanted re - renders and make application slow.
              <br />
              <span className="font-mono text-primary glass rounded-2xl text-xl border glow-border px-1 ">
                Here what I always Quote:"Learning is not a Linear process"
              </span>
              after all I am learning from the best__"He keeps saying that"😇
            </p>
          </span>
        </div>
      </div>
    </section>
  );
};
