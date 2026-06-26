import {
  Github,
  Linkedin,
  Twitter,
  Mail,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-24" id ="contact">

      {/* CTA */}

      <section className="section">

        <div className="rounded-[40px] bg-primary text-white p-12 lg:p-20 shadow-2xl">

          <div className="max-w-3xl">

            <span className="rounded-full bg-secondary px-4 py-2 text-dark font-semibold">
              START TODAY
            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight">

              Ready to automate
              <br />
              your business?

            </h2>

            <p className="mt-6 text-lg text-gray-200">

              Join thousands of businesses using AIFlow
              to automate workflows and boost productivity.

            </p>

            <div className="mt-10 flex gap-5 flex-wrap">

              <button className="rounded-xl bg-secondary px-8 py-4 font-bold text-dark hover:scale-105 transition">

                Start Free Trial

              </button>

              <button className="rounded-xl border border-white px-8 py-4 hover:bg-white hover:text-primary transition">

                Contact Sales

              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}

      <section className="section py-20">

        <div className="grid lg:grid-cols-4 gap-12">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-heading font-bold text-primary">

              AIFlow

            </h2>

            <p className="mt-5 text-gray-600 leading-8">

              Modern AI automation platform
              helping businesses build
              intelligent workflows.

            </p>

          </div>

          {/* Company */}

          <div>

            <h3 className="font-bold mb-6">

              Company

            </h3>

            <ul className="space-y-3 text-gray-600">

              <li>About</li>

              <li>Careers</li>

              <li>Blog</li>

              <li>Contact</li>

            </ul>

          </div>

          {/* Resources */}

          <div>

            <h3 className="font-bold mb-6">

              Resources

            </h3>

            <ul className="space-y-3 text-gray-600">

              <li>Documentation</li>

              <li>API</li>

              <li>Pricing</li>

              <li>Help Center</li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="font-bold mb-6">

              Connect

            </h3>

            <div className="flex gap-5">

              <Github className="cursor-pointer hover:text-primary transition"/>

              <Linkedin className="cursor-pointer hover:text-primary transition"/>

              <Twitter className="cursor-pointer hover:text-primary transition"/>

              <Mail className="cursor-pointer hover:text-primary transition"/>

            </div>

          </div>

        </div>

        <div className="mt-16 border-t pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">

            © 2026 AIFlow. All rights reserved.

          </p>

          <p className="text-gray-500 mt-4 md:mt-0">

            Built with React & Tailwind CSS

          </p>

        </div>

      </section>

    </footer>
  );
};

export default Footer;