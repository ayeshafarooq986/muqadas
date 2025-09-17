import React from "react";

const About: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="About Pic"
        width={150}
        height={150}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">About Page</h1>
      <p className="mt-4 text-lg">We are building this project with Next.js 15 and Tailwind CSS.</p>
    </main>
  );
};

export default About;
