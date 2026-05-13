"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [showNav, setShowNav] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // <-- tambah ini

  const handleScroll = () => {
    const section = document.getElementById("next-section");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const onScroll = () => {
      setShowNav(window.scrollY > 200);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
  if (typeof window === "undefined") return;

  const section = document.getElementById(id);
  if (!section) return;

  section.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  setMenuOpen(false);
};

  return (
    <div>


<nav
  className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl transition-all duration-500 ${
    showNav
      ? "opacity-100 translate-y-0"
      : "opacity-0 -translate-y-10 pointer-events-none"
  }`}
>
  <div className="flex items-center justify-between px-6 md:px-10 py-3 rounded-2xl 
                  bg-black/10 backdrop-blur-lg border border-white/20 shadow-xl">
    
    <h1 className="text-white font-bold text-xl">Portofolio</h1>


    <ul className="hidden md:flex gap-8 text-white text-lg">
      <li onClick={() => scrollToSection("next-section")} className="hover:text-orange-400 cursor-pointer transition">Home</li>
      <li onClick={() => scrollToSection("about")} className="hover:text-orange-400 cursor-pointer transition">About</li>
      <li onClick={() => scrollToSection("skill")} className="hover:text-orange-400 cursor-pointer transition">Skill</li>
      <li onClick={() => scrollToSection("project")} className="hover:text-orange-400 cursor-pointer transition">Project</li>
      <li onClick={() => scrollToSection("contact")} className="hover:text-orange-400 cursor-pointer transition">Contact</li>
    </ul>

    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="md:hidden flex flex-col gap-1"
    >
      <span className="w-6 h-[2px] bg-white"></span>
      <span className="w-6 h-[2px] bg-white"></span>
      <span className="w-6 h-[2px] bg-white"></span>
    </button>
  </div>

 
  {menuOpen && (
    <div className="md:hidden mt-2 rounded-2xl bg-black/90 backdrop-blur-lg border border-white/20 p-5 flex flex-col gap-4 text-white text-center">
      <span onClick={() => scrollToSection("next-section")} className="hover:text-orange-400 cursor-pointer">Home</span>
      <span onClick={() => scrollToSection("about")} className="hover:text-orange-400 cursor-pointer">About</span>
      <span onClick={() => scrollToSection("skill")} className="hover:text-orange-400 cursor-pointer">Skill</span>
      <span onClick={() => scrollToSection("project")} className="hover:text-orange-400 cursor-pointer">Project</span>
      <span onClick={() => scrollToSection("contact")} className="hover:text-orange-400 cursor-pointer">Contact</span>
    </div>
  )}
</nav>

      <div  className="relative w-full h-screen overflow-hidden">
        
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/background1.mp4" type="video/mp4" />
        </video>

        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>

        <div className="relative z-20 flex flex-col items-center justify-center h-full text-white gap-6">
          
          <h1 className="text-5xl font-bold text-center animate-fade-in-up">
            Welcome to My{" "}
            <span className="text-orange-500 drop-shadow-[0_0_10px_rgba(255,165,0,0.8)]">
              Portfolio Website
            </span>
          </h1>

          <div className="relative rounded-xl p-[2px] animate-fade-in-up delay-300 mt-8">
            
            <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] bg-[length:330%_300%] animate-border-flow blur-sm opacity-100"></div>

            <button
              onClick={handleScroll}
              className="relative z-10 font-bold text-[20px] px-6 py-3 rounded-xl bg-black backdrop-blur-md hover:scale-105 transition"
            >
              START NOW
            </button>

          </div>

        </div>
      </div>

    
<div
  id="next-section"
  className="w-full min-h-screen bg-black flex items-center justify-center px-6 md:px-20"
>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center max-w-6xl w-full">
    
    <div className="flex flex-col gap-5 text-center md:text-left animate-fade-in-up md:pr-4 order-2 md:order-1">
      
      <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
        Hello! I am{" "}
        <span className="text-orange-500 drop-shadow-[0_0_8px_rgba(255,165,0,0.8)]">
          Choky
        </span>
      </h1>

      <p className="text-base md:text-xl text-gray-300 leading-relaxed">
        Saya Choky Aditya Susanto, bisa dipanggil Choky. Saya menempuh sekolah
        di jenjang SMK Jurusan Rekayasa Perangkat Lunak dan memiliki minat di bidang teknologi serta pengembangan web dan aplikasi.
      </p>

    </div>

    <div className="flex justify-center md:justify-end animate-fade-in-up delay-300 md:pl-4 order-1 md:order-2">
      <img
        src="/chokyporto1.jpeg"
        alt="Choky"
        className="w-56 h-56 md:w-96 md:h-96 object-cover rounded-2xl shadow-lg 
                   shadow-[0_0_30px_rgba(255,165,0,0.3)]"
      />
    </div>

  </div>
</div>

    
<div id="about" className="w-full min-h-screen bg-black flex items-center justify-center px-6 md:px-20">
  
  <div className="max-w-3xl w-full text-center flex flex-col items-center gap-6 animate-fade-in-up">

    <h1 className="text-4xl md:text-5xl font-bold text-white">
      About <span className="text-orange-500">Me</span>
    </h1>

    <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
      Saya adalah siswa kelas 11 jurusan Rekayasa Perangkat Lunak yang mendalami pengembangan web dan aplikasi. Saya memiliki semangat tinggi
      untuk mempelajari teknologi baru dan siap menerapkan kemampuan saya selama kegiatan PKL agar mendapatkan pengalaman kerja nyata di dunia industri.
      Saya juga memiliki hobi editing video mau gambar, lalu saya juga suka mendesain.
    </p>

    <div className="mt-4 relative w-fit">
      <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] bg-[length:330%_300%] animate-border-flow blur-sm"></div>

      <a
        href="https://drive.google.com/file/d/1GbuZcLXCcHZ4x4QfBesP0s0GxYz8dTAR/view?usp=drivesdk"
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 inline-block font-semibold text-[18px] px-6 py-3 rounded-xl bg-black backdrop-blur-md hover:scale-105 transition text-white"
      >
        Download CV
      </a>
    </div>

  </div>

</div>

      <div id="skill" className="w-full min-h-screen bg-black flex items-center justify-center px-6 md:px-20">
        
        <div className="max-w-6xl w-full flex flex-col items-center gap-12">

          <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
            My <span className="text-orange-500">Skills</span>
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full items-stretch">

            <div className="p-[2px] rounded-xl relative group h-full">
              <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] bg-[length:330%_300%] animate-border-flow blur-sm"></div>
              <div className="relative bg-black rounded-xl p-6 text-center text-white backdrop-blur-md transition duration-300 group-hover:scale-105 h-full flex flex-col">
                <h2 className="text-xl font-bold mb-3">Frontend</h2>
                <ul className="flex flex-wrap justify-center gap-3 mt-4">
                  {["React", "Next.js", "Tailwind CSS", "CSS", "Flutter", "Dart"].map((skill) => (
                    <li key={skill} className="px-4 py-2 text-sm bg-white/10 border border-white/20 rounded-xl backdrop-blur-md hover:bg-orange-500/20 hover:border-orange-400 hover:scale-105 transition duration-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-[2px] rounded-xl relative group h-full">
              <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] bg-[length:330%_300%] animate-border-flow blur-sm"></div>
              <div className="relative bg-black rounded-xl p-6 text-center text-white backdrop-blur-md transition duration-300 group-hover:scale-105 h-full flex flex-col">
                <h2 className="text-xl font-bold mb-3">Backend</h2>
                <ul className="flex flex-wrap justify-center gap-3 mt-4">
                  {["MySQL", "Supabase"].map((skill) => (
                    <li key={skill} className="px-4 py-2 text-sm bg-white/10 border border-white/20 rounded-xl backdrop-blur-md hover:bg-orange-500/20 hover:border-orange-400 hover:scale-105 transition duration-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-[2px] rounded-xl relative group h-full">
              <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] bg-[length:330%_300%] animate-border-flow blur-sm"></div>
              <div className="relative bg-black rounded-xl p-6 text-center text-white backdrop-blur-md transition duration-300 group-hover:scale-105 h-full flex flex-col">
                <h2 className="text-xl font-bold mb-3">UI / UX</h2>
                <ul className="flex flex-wrap justify-center gap-3 mt-4">
                  {["Figma", "Canva"].map((skill) => (
                    <li key={skill} className="px-4 py-2 text-sm bg-white/10 border border-white/20 rounded-xl backdrop-blur-md hover:bg-orange-500/20 hover:border-orange-400 hover:scale-105 transition duration-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-[2px] rounded-xl relative group h-full">
              <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] bg-[length:330%_300%] animate-border-flow blur-sm"></div>
              <div className="relative bg-black rounded-xl p-6 text-center text-white backdrop-blur-md transition duration-300 group-hover:scale-105 h-full flex flex-col">
                <h2 className="text-xl font-bold mb-3">Editing</h2>
                <ul className="flex flex-wrap justify-center gap-3 mt-4">
                  {["CapCut", "Alight Motion", "IbisPaint"].map((skill) => (
                    <li key={skill} className="px-4 py-2 text-sm bg-white/10 border border-white/20 rounded-xl backdrop-blur-md hover:bg-orange-500/20 hover:border-orange-400 hover:scale-105 transition duration-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

        </div>

      </div>

<div id="project" className="w-full min-h-screen bg-black flex items-center justify-center px-6 md:px-20">
  
  <div className="max-w-6xl w-full flex flex-col items-center gap-12">

    <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
      My <span className="text-orange-500">Projects</span>
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">

      {[
        { title: "WonderTrail", desc: "Project menggunakan Flutter", img: "/WonderTrail.png" },
        { title: "Tampilan Gojek", desc: "Project menggunakan Flutter", img: "/Gojek.jpg" },
        { title: "Game Wuthering Waves", desc: "Meniru tampilan website game", img: "/Wuwa.png" },
        { title: "UI UX", desc: "Membuat UI UX untuk project website", img: "/figmoy.png" },
        { title: "Flutter Navigation", desc: "Saya belajar Flutter Navigation", img: "/Navigation.png" },
        { title: "Simpati", desc: "Saya membuat tampilan Simpati", img: "/Simpati.png" },
      ].map((p, i) => (
        <div key={i} className="p-[2px] rounded-xl relative group">

          <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] blur-sm"></div>

          <div className="relative bg-black rounded-xl p-5 text-white flex flex-col gap-4 backdrop-blur-md group-hover:scale-105 transition h-full">

            <img
              src={p.img}
              alt={p.title}
              className="w-full h-40 object-cover rounded-lg"
            />

            <h2 className="text-lg font-bold">{p.title}</h2>

            <p className="text-sm text-gray-300">{p.desc}</p>

          </div>

        </div>
      ))}

    </div>

  </div>

</div>

<div id="karyaku" className="mt-10 w-full min-h-screen bg-black flex items-center justify-center px-6 md:px-20">
  
  <div className="max-w-6xl w-full flex flex-col items-center gap-12">

    <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
      Karya <span className="text-orange-500">Ku</span>
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full">

      {[
        { title: "Refrensi Anime", img: "/karya1.jpeg" },
        { title: "Style Minecraft", img: "/karya2.jpeg" },
        { title: "Style GlowLine", img: "/karya3.jpeg" },
        { title: "Berita", img: "/karya4.jpeg" },
      ].map((k, i) => (
        <div key={i} className="p-[2px] rounded-xl relative group">

          <div className="absolute inset-0 rounded-xl bg-[linear-gradient(220deg,orange,black,orange)] blur-sm"></div>

          <div className="relative bg-black rounded-xl p-3 text-white backdrop-blur-md group-hover:scale-105 transition">

            <div className="w-full aspect-[3/4] overflow-hidden rounded-lg">
              <img
                src={k.img}
                alt={k.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="text-sm font-semibold text-center mt-3">
              {k.title}
            </h2>

          </div>

        </div>
      ))}

    </div>

  </div>

</div>

  <div id="contact" className="w-full bg-white flex items-center justify-center px-6 md:px-20 py-20 mt-20">
            <div className="max-w-5xl w-full flex flex-col items-center gap-8 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-black">
                    Choky Aditya Susanto
                </h1>

                <p className="text-gray-600 text-lg max-w-2xl">
                    Saya adalah pelajar SMK jurusan Rekayasa Perangkat Lunak yang memiliki minat
                    di bidang pengembangan web dan aplikasi. Saya senang belajar hal baru dan
                    membangun project yang bermanfaat.
                </p>

                <div className="w-20 h-1 bg-orange-500 rounded-full"></div>

                <div className="flex flex-col md:flex-row gap-6 mt-6">
                    {/* Email */}
                    <a
                        href="mailto:chokyas126@gmail.com"
                        className="flex items-center gap-3 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
                    >
                        <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="text-gray-700">chokyas126@gmail.com</span>
                    </a>

                    {/* Instagram */}
                    <a
                        href="https://instagram.com/chokyas_"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
                    >
                        <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                        <span className="text-gray-700">@chokyas_</span>
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/cohiru"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
                    >
                        <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57C20.565 21.795 24 17.31 24 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                        <span className="text-gray-700">github.com/cohiru</span>
                    </a>
                </div>
            </div>
        </div>
      </div>
  );
}