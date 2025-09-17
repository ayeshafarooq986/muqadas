import React from "react";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="Home Pic"
        width={150}
        height={150}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Home Page</h1>
      <p className="mt-4 text-lg">Welcome! Explore our simple Next.js website.</p>
    </main>
  );
};

export default Home;
