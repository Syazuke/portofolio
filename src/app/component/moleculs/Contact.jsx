import { SocialMedia } from "@/app/libs/AllArrayData";
import { Mail } from "lucide-react";
import Link from "next/link";

const Contact = () => {
  return (
    <div id="contact" className="p-6">
      <div className="flex flex-col items-center justify-center gap-6 p-16 text-center rounded-4xl bg-linear-to-br from-cyan-400/5 to-purple-500/5 border border-cyan-400/12">
        <p className="text-sm text-primary">-- LET'S COLLABORATE</p>
        <h2 className="text-2xl text-white font-semibold">
          Have an idea? I'd love to hear about it
        </h2>
        <p className="text-zinc-500">
          Whether it's full product build, a performance audit, or a side
          project - let's male something worth using
        </p>
        <div className="flex flex-col md:flex-row items-center gap-4">
          <Link
            href="/"
            className="flex flex-row gap-2 bg-primary text-center px-4 py-5 rounded-2xl cursor-pointer"
          >
            <Mail />
            <p> farizalwasi24@gmail.com</p>
          </Link>
          <div className="flex gap-3">
            {SocialMedia.map((i) => (
              <Link
                key={i.name}
                href={i.path}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl p-2 bg-linear-to-br from-cyan-400/5 to-purple-500/5 border border-cyan-400/12"
              >
                <p className="text-2xl text-zinc-500">{i.logo}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
