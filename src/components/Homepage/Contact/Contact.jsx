function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-16 py-24 bg-[#0b1422]"
    >
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-emerald-400 font-semibold mb-3">
          GET IN TOUCH
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Let's Work <span className="text-emerald-400">Together</span>
        </h2>

        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          Have a project idea or looking for a developer?
          Feel free to contact me. Let's build something great together.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <a
            href="mailto:rafiMDrafiurrahman@gmail.com"
            className="btn bg-emerald-400 text-black border-none hover:bg-emerald-300"
          >
            <span>✉</span>
            Send Me an Email
          </a>

          <a
            href="#projects"
            className="btn btn-outline border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black"
          >
            View My Projects
          </a>

        </div>

        <div className="mt-10 text-gray-400">
          <p>Email</p>
          <a
            href="mailto:rafiMDrafiurrahman@gmail.com"
            className="text-emerald-400 hover:underline"
          >
            rafimdabidurrahman@gmail.com
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;