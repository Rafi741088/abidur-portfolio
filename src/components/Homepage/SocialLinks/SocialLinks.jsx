
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
} from "react-icons/fa";

function SocialLinks() {
  const socials = [
    {
      name: "GitHub",
      username: "My GitHub Profile",
      icon: FaGithub,
      url: "https://github.com/YOUR_USERNAME",
    },
    {
      name: "LinkedIn",
      username: "My LinkedIn Profile",
      icon: FaLinkedin,
      url: "https://www.linkedin.com/in/YOUR_USERNAME/",
    },
    {
      name: "Facebook",
      username: "My Facebook Profile",
      icon: FaFacebook,
      url: "https://www.facebook.com/YOUR_PROFILE",
    },
    {
      name: "Email",
      username: "Contact Me",
      icon: FaEnvelope,
      url: "mailto:rafiMDrafiurrahman@gmail.com",
    },
  ];

  return (
    <section
      id="social"
      className="px-6 md:px-16 py-20 bg-[#080d18]"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-emerald-400 font-semibold mb-3">
          CONNECT WITH ME
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mb-10">
          Find Me <span className="text-emerald-400">Online</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {socials.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.url}
                target={social.name === "Email" ? undefined : "_blank"}
                rel={social.name === "Email" ? undefined : "noopener noreferrer"}
                className="bg-[#111e30] border border-gray-800 rounded-xl p-6 hover:border-emerald-400 hover:-translate-y-1 transition duration-300"
              >
                <Icon className="text-3xl text-emerald-400 mb-4" />

                <h3 className="text-white font-bold text-lg">
                  {social.name}
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  {social.username}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SocialLinks;
