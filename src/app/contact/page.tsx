import React from "react";

const Contact: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="Contact Pic"
        width={150}
        height={150}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Contact Page</h1>
      <p className="mt-4 text-lg">Reach out to us at support@example.com.</p>
    </main>
  );
};

export default Contact;
