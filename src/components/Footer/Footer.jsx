import {
  Mail,
  Globe,
  Send,
  Briefcase,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-24" id="contact">

      {/* CTA */}

      <section className="section">

        <div className="rounded-[40px] bg-primary p-12 text-white shadow-2xl lg:p-20">

          <div className="max-w-3xl">

            <span className="rounded-full bg-secondary px-4 py-2 font-semibold text-dark">
              START TODAY
            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight">
              Ready to automate
              <br />
              your business?
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-200">
              Join thousands of businesses using AIFlow to automate
              workflows and boost productivity.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <button
                className="
                  rounded-xl
                  bg-secondary
                  px-8
                  py-4
                  font-bold
                  text-dark
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:shadow-lg
                "
              >
                Start Free Trial
              </button>

              <button
                className="
                  rounded-xl
                  border
                  border-white
                  px-8
                  py-4
                  transition-all
                  duration-300
                  hover:bg-white
                  hover:text-primary
                  hover:scale-105
                "
              >
                Contact Sales
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}

      <section className="section py-20">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <h2 className="font-heading text-3xl font-bold text-primary">
              AIFlow
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Modern AI automation platform helping businesses build
              intelligent workflows.
            </p>

          </div>

          {/* Company */}

          <div>

            <h3 className="mb-6 font-bold">
              Company
            </h3>

            <ul className="space-y-3 text-gray-600">

              <li className="cursor-pointer hover:text-primary">
                About
              </li>

              <li className="cursor-pointer hover:text-primary">
                Careers
              </li>

              <li className="cursor-pointer hover:text-primary">
                Blog
              </li>

              <li className="cursor-pointer hover:text-primary">
                Contact
              </li>

            </ul>

          </div>

          {/* Resources */}

          <div>

            <h3 className="mb-6 font-bold">
              Resources
            </h3>

            <ul className="space-y-3 text-gray-600">

              <li className="cursor-pointer hover:text-primary">
                Documentation
              </li>

              <li className="cursor-pointer hover:text-primary">
                API
              </li>

              <li className="cursor-pointer hover:text-primary">
                Pricing
              </li>

              <li className="cursor-pointer hover:text-primary">
                Help Center
              </li>

            </ul>

          </div>

          {/* Connect */}

          <div>

            <h3 className="mb-6 font-bold">
              Connect
            </h3>

            <div className="flex gap-5">

              <Globe
                size={22}
                className="cursor-pointer transition hover:text-primary hover:scale-110"
              />

              <Briefcase
                size={22}
                className="cursor-pointer transition hover:text-primary hover:scale-110"
              />

              <Send
                size={22}
                className="cursor-pointer transition hover:text-primary hover:scale-110"
              />

              <Mail
                size={22}
                className="cursor-pointer transition hover:text-primary hover:scale-110"
              />

            </div>

          </div>

        </div>

        <div className="mt-16 flex flex-col items-center justify-between border-t pt-8 md:flex-row">

          <p className="text-gray-500">
            © 2026 AIFlow. All rights reserved.
          </p>

          <p className="mt-4 text-gray-500 md:mt-0">
            Built with React & Tailwind CSS
          </p>

        </div>

      </section>

    </footer>
  );
};

export default Footer;