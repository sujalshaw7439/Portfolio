
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Page3 = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      contentRef.current,
      {
        y: 100,
        opacity: 0,
        rotateY: 90,
      },
      {
        y: 0,
        opacity: 1,
        rotateY: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div
      ref={sectionRef}
      className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-16 font-serif"
    >
      <div
        ref={contentRef}
        className="max-w-4xl w-full bg-white text-black rounded-2xl shadow-2xl p-10 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center uppercase">Connect With Me</h2>

        <div className="space-y-2 text-lg">
          <p>
            <span className="font-semibold">Phone:</span> +91 7439609318
          </p>
          <p>
            <span className="font-semibold">Email:</span> sujalshaw200401@gmail.com
          </p>
          <p>
            <span className="font-semibold">
              <a
                href="https://github.com/sujalshaw7439"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800 transition duration-300"
              >
                GitHub
              </a>
            </span>
          </p>
          <p>
            <span className="font-semibold">
              <a
                href="https://www.linkedin.com/in/sujal-shaw-48440b320"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800 transition duration-300"
              >
                LinkedIn
              </a>
            </span>
          </p>
          <p>
            <span className="font-semibold">
              <a
                href="/SUJALSHAW.pdf"
                download
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Download My Resume
              </a>
            </span>
          </p>
        </div>

        <hr className="border-gray-300" />

        <div className="space-y-2 text-lg">
          <h3 className="text-xl font-bold">Education:</h3>
          <p>
           JIS College of Engineering<br />
           B. Tech in Computer Science & Engineering <br />
            Batch: 2022 - 2026 <br />
            CGPA: 7.6/10 <br />
          </p>
        </div>

        <div className="space-y-2 text-lg">
          <h3 className="text-xl font-bold">Skills :</h3>
          <p>
         •	Programming Languages: Java, Python, C <br />
         •	Data & BI Tools: Power BI  <br />
         •	Frontend: HTML, CSS, Tailwind CSS, JavaScript  <br />
         •	Database: SQL  <br />
         •	Tools: Git, VS Code, Canva <br />

          </p>
          
        </div>
        
        <div className="space-y-2 text-lg">
          <h3 className="text-xl font-bold">Projects :</h3>
          <p>
          •	Personal Portfolio Website – Designed and developed by React.JS & Tailwind CSS<br />
          •	Food Recipe Finder Website – Built a JavaScript-based web application to fetch and display recipes. <br />
          •	Power BI Dashboard – Created interactive dashboards using Power BI to analyze and visualize datasets.  <br />

          </p>
          
        </div>
        <div className="space-y-2 text-lg">
          <h3 className="text-xl font-bold">Certificate :</h3>
          <p>
         •	OOP Using C++ – University of Illinois (Coursera)<br />
         •	Full Stack Web Development – JIS College of Engineering  <br />
         •	Java Certification – HackerRank<br />
        

          </p>
          
        </div>
      </div>
    </div>
  );
};

export default Page3;

