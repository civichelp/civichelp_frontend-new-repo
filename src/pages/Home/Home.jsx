
import { Link } from "react-router";

const features = [
  {
    number: "01",
    icon: "⌖",
    title: "Location-Based Reporting",
    description:
      "Identify the exact location of a public issue using an interactive map.",
  },
  {
    number: "02",
    icon: "▤",
    title: "Simple Complaint Submission",
    description:
      "Report problems with a clear description, category and supporting photographs.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Complaint Tracking",
    description:
      "Follow the progress of your submitted complaints and check their latest status.",
  },
  {
    number: "04",
    icon: "♧",
    title: "Authority Coordination",
    description:
      "Connect reported community issues with the responsible authorities.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Register to access CivicHelp and its complaint reporting features.",
  },
  {
    number: "02",
    title: "Report a Public Issue",
    description:
      "Describe the problem, select its category and mark the location on the map.",
  },
  {
    number: "03",
    title: "Follow the Progress",
    description:
      "Check complaint updates and stay informed about actions taken by authorities.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO SECTION - UNCHANGED */}
      <section className="relative flex min-h-[680px] items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1764505879646-75688622ea39?auto=format&fit=crop&w=2200&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-[#071B32]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B32]/90 via-[#071B32]/70 to-transparent" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-28 lg:grid-cols-2 lg:px-10">
          <div className="max-w-2xl text-white">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-blue-100 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              A smarter way to improve our communities
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Better Communities
              <span className="mt-2 block text-blue-400">
                Start With Your Voice.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              CivicHelp makes it easier for citizens to report public
              problems, communicate with responsible authorities and
              follow the progress of reported issues. Together, we can
              work towards cleaner, safer and better communities.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Get Started →
              </Link>

              <a
                href="#how-it-works"
                className="rounded-lg border border-white/50 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#102A43]"
              >
                Learn How It Works
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-white/20 pt-7">
              <div className="flex -space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#102A43] bg-blue-100 text-lg">♙</div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#102A43] bg-blue-200 text-lg">♙</div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#102A43] bg-blue-300 text-lg">♙</div>
              </div>

              <p className="max-w-xs text-sm leading-6 text-blue-100">
                A platform designed to encourage citizen participation
                and community improvement.
              </p>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative ml-auto max-w-lg">
              <img
                src="https://reportaproblem.com/reportaproblem-citizen-photographing-pothole-for-proof.jpg"
                alt="Citizen reporting a damaged public road"
                className="h-[440px] w-full rounded-2xl object-cover shadow-2xl"
              />

              <div className="absolute -bottom-6 -left-8 max-w-xs rounded-xl border border-white/60 bg-white p-5 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-2xl text-blue-600">
                    ⌖
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">
                      Your Community Matters
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Be part of positive change
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION - REDESIGNED */}
      <section id="about" className="relative px-6 py-28 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-2xl bg-blue-100" />

            <img
              src="https://amaderchattogram.ccc.gov.bd/front/img/easy-step-3.png"
              alt="Public issue reporting example"
              className="relative z-10 h-[420px] w-full rounded-2xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-7 -right-4 z-20 rounded-xl bg-[#102A43] px-7 py-5 text-white shadow-xl sm:-right-7">
              <p className="text-sm text-blue-200">Our Purpose</p>
              <p className="mt-1 text-xl font-bold">Better Public Services</p>
            </div>
          </div>

          <div className="lg:pl-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              ABOUT CIVICHELP
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-[42px]">
              Giving Citizens a Better Way to Speak Up.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Public issues such as damaged roads, poor waste management
              and broken street lights can affect everyday life.
              Reporting these problems and following their progress
              should not be complicated.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              CivicHelp provides a centralized platform where citizens
              can submit complaints, select problem locations and
              monitor updates from responsible authorities.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Easy and organized complaint submission",
                "Location-based public issue reporting",
                "Transparent complaint status updates",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                    ✓
                  </span>
                  <p className="font-medium text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <Link
              to="/register"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Explore CivicHelp <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION - REDESIGNED */}
      <section id="features" className="bg-[#F4F7FC] px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[3px] text-blue-600">
                WHAT WE OFFER
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Everything You Need to Make a Difference.
              </h2>
            </div>

            <p className="max-w-md leading-7 text-slate-500">
              Discover the tools that make reporting public problems
              easier, more organized and more accessible.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue-50 transition group-hover:scale-150" />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-3xl text-white shadow-lg shadow-blue-200 transition group-hover:rotate-6">
                    {feature.icon}
                  </span>

                  <span className="text-sm font-bold tracking-widest text-slate-300">
                    {feature.number}
                  </span>
                </div>

                <h3 className="relative mt-8 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="relative mt-4 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - REDESIGNED */}
      <section id="how-it-works" className="px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[3px] text-blue-600">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              How CivicHelp Works
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              Three simple steps to report a public issue and stay
              informed about its progress.
            </p>
          </div>

          <div className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8">
            <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-blue-200 md:block" />

            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-blue-600 text-2xl font-bold text-white shadow-xl shadow-blue-200">
                  {step.number}
                </div>

                <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                    STEP {index + 1}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CALL TO ACTION - REDESIGNED */}
      <section className="px-6 pb-28 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#102A43] px-8 py-16 text-white shadow-2xl sm:px-14 lg:px-16">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[3px] text-blue-300">
                BE PART OF THE CHANGE
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Your Voice Can Help Build a Better Community.
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-blue-100/80">
                Every reported issue is an opportunity to make a
                difference. Join CivicHelp and take an active role
                in improving the places we live.
              </p>

          
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1100&q=85"
                alt="People working together as a community"
                className="h-[320px] w-full rounded-2xl object-cover shadow-2xl"
              />

              <div className="absolute -bottom-5 -left-5 rounded-xl border border-white/20 bg-white p-5 text-slate-800 shadow-xl">
                <p className="text-sm font-bold">Small Actions Matter</p>
                <p className="mt-1 text-xs text-slate-500">
                  Together for a better community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
