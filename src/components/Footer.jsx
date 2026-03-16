import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/palrahul8469",
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://www.facebook.com/profile.php?id=100009366554781",
  },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  { name: "WhatsApp", icon: MessageCircle, href: "https://wa.me/918469991767" },
  { name: "Mail", icon: Mail, href: "mailto:adityarpathak7@gmail.com" },
  // {
  //   name: "Mail",
  //   icon: Mail,
  //   href: "https://mail.google.com/mail/?view=cm&fs=1&to=adityarpathak7@gmail.com&su=Solar%20Inquiry&body=Hello%20SuryaSaathi%20Solar,",
  // },
];

function Footer() {
  return (
    <footer className="mt-20 bg-dark text-slate-200">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-2">
        <div>
          <h2 className="font-heading text-2xl font-bold text-primary">
            SuryaSaathi Solar
          </h2>
          <p className="mt-4 max-w-md text-sm text-slate-300">
            Trusted solar energy partner for homes and businesses in Surat,
            helping families and organizations move to clean and cost-effective
            power.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="font-heading text-lg font-semibold text-light">
              Address
            </h3>
            <address className="mt-3 not-italic text-sm leading-6 text-slate-300">
              195, Hariom Nagar
              <br />
              Pandesara
              <br />
              Surat, Gujarat 394221
            </address>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold text-light">
              Phone
            </h3>
            <a
              href="tel:+918469991767"
              className="mt-3 inline-flex items-center gap-2 text-sm text-slate-200 transition hover:text-primary"
            >
              <PhoneCall size={16} />
              +91 8469991767
            </a>

            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="rounded-full border border-slate-600 p-2 text-slate-200 transition hover:border-primary hover:bg-primary/20 hover:text-primary"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700 py-4 text-center text-xs text-slate-400">
        Website Designed by{" "}
        <a
          href="https://www.linkedin.com/in/aaditya-r-pathak/"
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline"
        >
          Aaditya Pathak
        </a>
      </div>
    </footer>
  );
}

export default Footer;
